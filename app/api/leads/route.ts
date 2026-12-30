export const runtime = "edge";

interface LeadPayload {
  type?: "inquiry" | "newsletter";
  businessName?: string;
  businessType?: string;
  socialLink?: string;
  contact?: string;
  packageInterest?: string;
  message?: string;
  email?: string;
  consent?: boolean;
}

function clean(value: unknown, maxLen = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request): Promise<Response> {
  let raw: LeadPayload;
  try {
    raw = (await request.json()) as LeadPayload;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const type = raw.type === "newsletter" ? "newsletter" : "inquiry";
  const consent = Boolean(raw.consent);

  if (!consent) {
    return Response.json(
      { ok: false, error: "Please confirm privacy consent to submit." },
      { status: 400 }
    );
  }

  const leadId = `dm-${crypto.randomUUID().slice(0, 8)}`;
  const createdAt = new Date().toISOString();

  const record =
    type === "newsletter"
      ? {
          id: leadId,
          type,
          email: clean(raw.email, 200),
          consent,
          created_at: createdAt,
        }
      : {
          id: leadId,
          type,
          business_name: clean(raw.businessName, 160),
          business_type: clean(raw.businessType, 120),
          social_link: clean(raw.socialLink, 240),
          contact: clean(raw.contact, 160),
          package_interest: clean(raw.packageInterest, 180),
          message: clean(raw.message, 1000),
          consent,
          created_at: createdAt,
        };

  if (type === "newsletter" && (!record.email || !record.email.includes("@"))) {
    return Response.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (type === "inquiry" && (!record.business_name || !record.contact)) {
    return Response.json(
      { ok: false, error: "Business name and best contact are required." },
      { status: 400 }
    );
  }

  const alertText =
    type === "newsletter"
      ? `[Directmark] New Direct Notes subscriber: ${record.email} (${leadId})`
      : `[Directmark] New Preview Inquiry (${leadId})\nBusiness: ${record.business_name} (${record.business_type})\nContact: ${record.contact}\nPackage: ${record.package_interest}\nLink: ${record.social_link || "N/A"}${
          record.message ? `\nNotes: ${record.message}` : ""
        }`;

  const deliveredChannels: string[] = [];

  // 1. Optional Supabase REST storage (shared multi-tenant free tier)
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (supabaseUrl && supabaseKey) {
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/studio_leads`, {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(record),
      });
      if (res.ok) deliveredChannels.push("supabase");
    } catch {
      // non-fatal during optional integration
    }
  }

  // 2. Optional Telegram Bot instant alert (free)
  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChatId = process.env.TELEGRAM_CHAT_ID;
  if (tgToken && tgChatId) {
    try {
      const res = await fetch(
        `https://api.telegram.org/bot${tgToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: tgChatId, text: alertText }),
        }
      );
      if (res.ok) deliveredChannels.push("telegram");
    } catch {
      // non-fatal
    }
  }

  // 3. Optional Discord Webhook instant alert (free)
  const discordWebhook = process.env.DISCORD_WEBHOOK_URL;
  if (discordWebhook) {
    try {
      const res = await fetch(discordWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: alertText }),
      });
      if (res.ok) deliveredChannels.push("discord");
    } catch {
      // non-fatal
    }
  }

  // 4. Optional Resend free tier email alert (3,000 emails/mo)
  const resendKey = process.env.RESEND_API_KEY;
  const leadsTo = process.env.LEADS_TO_EMAIL;
  const leadsFrom =
    process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
  if (resendKey && leadsTo) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: leadsFrom,
          to: [leadsTo],
          subject:
            type === "newsletter"
              ? `Direct Notes Subscriber: ${record.email}`
              : `New Preview Request: ${record.business_name}`,
          text: alertText,
        }),
      });
      if (res.ok) deliveredChannels.push("resend");
    } catch {
      // non-fatal
    }
  }

  return Response.json(
    {
      ok: true,
      id: leadId,
      deliveredChannels,
    },
    { status: 200 }
  );
}
