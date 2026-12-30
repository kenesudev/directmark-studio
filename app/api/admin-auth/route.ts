export const runtime = "edge";

interface AttemptRecord {
  count: number;
  resetAt: number;
}

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const COOKIE_NAME = "dm_admin_session";
const SESSION_TTL_SECONDS = 8 * 60 * 60;

// In-memory rate-limit bucket (per edge isolate; pair with KV/Upstash in multi-region prod if needed)
const failedAttempts = new Map<string, AttemptRecord>();

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("cf-connecting-ip") || "unknown";
}

function getSigningSecret(): string {
  return (
    process.env.ADMIN_AUTH_SECRET ||
    "directmark-studio-demo-signing-secret-change-in-prod"
  );
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array | null {
  try {
    const padded = str.replace(/-/g, "+").replace(/_/g, "/");
    const padLen = (4 - (padded.length % 4)) % 4;
    const binary = atob(padded + "=".repeat(padLen));
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      out[i] = binary.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

async function signHmac(message: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(getSigningSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return toBase64Url(new Uint8Array(sig));
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get("cookie") || "";
  for (const part of header.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return rest.join("=");
  }
  return null;
}

async function createSessionToken(role: "staff" | "owner"): Promise<string> {
  const payload = JSON.stringify({
    role,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  });
  const encoded = toBase64Url(new TextEncoder().encode(payload));
  const sig = await signHmac(encoded);
  return `${encoded}.${sig}`;
}

async function verifySessionToken(
  token: string
): Promise<{ valid: boolean; role?: "staff" | "owner" }> {
  const parts = token.split(".");
  if (parts.length !== 2) return { valid: false };
  const [encoded, sig] = parts;
  const expected = await signHmac(encoded);
  if (!constantTimeEqual(sig, expected)) return { valid: false };
  const raw = fromBase64Url(encoded);
  if (!raw) return { valid: false };
  try {
    const parsed = JSON.parse(new TextDecoder().decode(raw)) as {
      role?: "staff" | "owner";
      exp?: number;
    };
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return { valid: false };
    }
    return { valid: true, role: parsed.role === "owner" ? "owner" : "staff" };
  } catch {
    return { valid: false };
  }
}

export async function GET(request: Request): Promise<Response> {
  const token = readCookie(request, COOKIE_NAME);
  if (!token) {
    return Response.json({ authenticated: false }, { status: 200 });
  }
  const verified = await verifySessionToken(token);
  if (!verified.valid) {
    return Response.json({ authenticated: false }, { status: 200 });
  }
  return Response.json(
    { authenticated: true, role: verified.role },
    { status: 200 }
  );
}

export async function POST(request: Request): Promise<Response> {
  const clientKey = getClientKey(request);
  const now = Date.now();
  const existing = failedAttempts.get(clientKey);

  if (existing && existing.resetAt > now && existing.count >= MAX_ATTEMPTS) {
    const retryAfterSeconds = Math.ceil((existing.resetAt - now) / 1000);
    return Response.json(
      {
        ok: false,
        error: `Too many failed attempts. Try again in ${Math.ceil(retryAfterSeconds / 60)} min.`,
        retryAfterSeconds,
      },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSeconds) },
      }
    );
  }

  let body: { pin?: unknown; role?: unknown };
  try {
    body = (await request.json()) as { pin?: unknown; role?: unknown };
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const pin = typeof body.pin === "string" ? body.pin.trim() : "";
  const requestedRole: "staff" | "owner" =
    body.role === "owner" ? "owner" : "staff";

  const expectedStaffPin = process.env.ADMIN_PIN || "1234";
  const expectedOwnerPin = process.env.OWNER_MASTER_PIN || "9999";

  const isOwnerMatch = constantTimeEqual(pin, expectedOwnerPin);
  const isStaffMatch = constantTimeEqual(pin, expectedStaffPin);

  const authorized =
    requestedRole === "owner" ? isOwnerMatch : isStaffMatch || isOwnerMatch;

  if (!authorized) {
    const current =
      existing && existing.resetAt > now
        ? existing
        : { count: 0, resetAt: now + WINDOW_MS };
    current.count += 1;
    failedAttempts.set(clientKey, current);
    const remaining = Math.max(0, MAX_ATTEMPTS - current.count);
    return Response.json(
      {
        ok: false,
        error:
          remaining > 0
            ? `Invalid PIN. ${remaining} attempt${remaining === 1 ? "" : "s"} remaining.`
            : "Too many failed attempts. Locked for 15 minutes.",
        remainingAttempts: remaining,
      },
      { status: 401 }
    );
  }

  failedAttempts.delete(clientKey);
  const grantedRole: "staff" | "owner" = isOwnerMatch ? "owner" : "staff";
  const token = await createSessionToken(grantedRole);

  const isHttps = request.url.startsWith("https://");
  const cookie = [
    `${COOKIE_NAME}=${token}`,
    "HttpOnly",
    "SameSite=Lax",
    "Path=/",
    `Max-Age=${SESSION_TTL_SECONDS}`,
    ...(isHttps ? ["Secure"] : []),
  ].join("; ");

  return Response.json(
    { ok: true, role: grantedRole },
    {
      status: 200,
      headers: { "Set-Cookie": cookie },
    }
  );
}

export async function DELETE(): Promise<Response> {
  return Response.json(
    { ok: true },
    {
      status: 200,
      headers: {
        "Set-Cookie": `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`,
      },
    }
  );
}
