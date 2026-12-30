/**
 * Edge-compatible one-way iCal (.ics) calendar sync utility.
 * Works on both Cloudflare Pages and Vercel Edge (Web-standard fetch only).
 *
 * Usage:
 *   const { dates } = await fetchExternalIcalDates("https://www.airbnb.com/calendar/ical/12345.ics");
 *   // Merge `dates` into booked slots for the property.
 */

export interface IcalSyncResult {
  dates: string[];
  error?: string;
}

function parseIcsDate(raw: string): Date | null {
  const cleaned = raw.trim().replace(/^VALUE=DATE:/i, "");
  const match = cleaned.match(/^(\d{4})(\d{2})(\d{2})/);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const dt = new Date(Date.UTC(year, month, day));
  return Number.isNaN(dt.getTime()) ? null : dt;
}

function formatUtcDateKey(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseIcsToBookedDates(icsContent: string): string[] {
  const booked = new Set<string>();
  const events = icsContent.split(/BEGIN:VEVENT/i).slice(1);

  for (const eventBlock of events) {
    const startMatch = eventBlock.match(/DTSTART[^:]*:([^\r\n]+)/i);
    const endMatch = eventBlock.match(/DTEND[^:]*:([^\r\n]+)/i);
    if (!startMatch) continue;

    const start = parseIcsDate(startMatch[1]);
    if (!start) continue;

    const end = endMatch ? parseIcsDate(endMatch[1]) : null;
    if (!end || end <= start) {
      booked.add(formatUtcDateKey(start));
      continue;
    }

    // Standard iCal DTEND is exclusive for all-day bookings
    const cursor = new Date(start.getTime());
    let guard = 0;
    while (cursor < end && guard < 366) {
      booked.add(formatUtcDateKey(cursor));
      cursor.setUTCDate(cursor.getUTCDate() + 1);
      guard += 1;
    }
  }

  return Array.from(booked).sort();
}

export async function fetchExternalIcalDates(
  icsUrl: string,
  revalidateSeconds = 900
): Promise<IcalSyncResult> {
  if (!icsUrl || !/^https?:\/\//i.test(icsUrl)) {
    return { dates: [], error: "Invalid iCal URL." };
  }

  try {
    const res = await fetch(icsUrl, {
      headers: { Accept: "text/calendar, text/plain;q=0.9, */*;q=0.8" },
      next: { revalidate: revalidateSeconds },
    });

    if (!res.ok) {
      return { dates: [], error: `Calendar feed returned HTTP ${res.status}.` };
    }

    const body = await res.text();
    if (!body.includes("BEGIN:VCALENDAR")) {
      return { dates: [], error: "Response is not a valid iCalendar (.ics) feed." };
    }

    return { dates: parseIcsToBookedDates(body) };
  } catch (err) {
    return {
      dates: [],
      error: err instanceof Error ? err.message : "Failed to fetch iCal feed.",
    };
  }
}
