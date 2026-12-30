export function formatPHP(amount: number, decimals = 0): string {
  return `₱${amount.toLocaleString("en-PH", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export function buildMessengerUrl(handle: string, message: string): string {
  return `https://m.me/${handle}?text=${encodeURIComponent(message)}`;
}

export function buildViberUrl(message: string): string {
  return `viber://forward?text=${encodeURIComponent(message)}`;
}

export function buildViberChatUrl(phoneNumber: string): string {
  const cleaned = phoneNumber.replace(/[^\d+]/g, "");
  return `viber://chat?number=${encodeURIComponent(cleaned)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fallback below
    }
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function toDateKey(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

export function formatDisplayDate(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(y, (m ?? 1) - 1, d ?? 1);
  return dt.toLocaleDateString("en-PH", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function generateBookingRef(dateKey: string, slotId: string): string {
  const compactDate = dateKey.replace(/-/g, "").slice(2);
  const slotCode =
    slotId === "day_tour"
      ? "DT"
      : slotId === "night_swim"
        ? "NS"
        : slotId === "overnight"
          ? "OV"
          : "CT";
  let hash = 0;
  const seed = `${dateKey}-${slotId}`;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
  }
  return `CV-${compactDate}-${slotCode}${String(1000 + hash).slice(-3)}`;
}

export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, "");
}
