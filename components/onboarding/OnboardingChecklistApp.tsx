"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CheckSquare,
  Copy,
  ShieldCheck,
  Square,
} from "lucide-react";
import { DirectmarkLogo } from "@/components/ui/DirectmarkLogo";
import { Toast } from "@/components/ui/Toast";
import { copyToClipboard } from "@/lib/utils";
import { STUDIO_CONFIG } from "@/src/config/studio";

const CHECKLIST_ITEMS = [
  {
    id: "logo",
    title: "Logo / Brand Mark",
    detail: "PNG (transparent background) or clean high-res JPG. If none yet, we’ll typeset a clean monochrome wordmark.",
  },
  {
    id: "photos",
    title: "5–8 Real High-Res Photos",
    detail: "Best daytime & night shots (pool/venue, rooms, signature dishes, courts, or fleet). Raw files preferred over compressed screenshots.",
  },
  {
    id: "rates",
    title: "Final Rates, Packages & Add-Ons",
    detail: "Day/Night/Overnight rates (or menu/service list), max pax, extra-guest fees, and optional add-on pricing.",
  },
  {
    id: "channels",
    title: "Official Channels Lock Details",
    detail: "Exact official Facebook Page URL, Instagram handle, active mobile/Viber number, and registered account name for guest verification.",
  },
  {
    id: "maps",
    title: "Google Maps Pin & Exact Address",
    detail: "Share your live Google Maps pin link so our Haversine distance card, Google Maps, and Waze deep links point to your exact gate.",
  },
  {
    id: "commute",
    title: "Local Commute & Fair-Fare Notes",
    detail: "Nearest landmark, bus terminal, typical tricycle/boat fare, and parking availability (helps guests avoid overcharging).",
  },
  {
    id: "policy",
    title: "Asset-First & 2-Round Revision Policy Confirmed",
    detail: "Build timer begins once all items above are sent. Includes 2 consolidated revision rounds; extra updates route to Seasonal Refresh (₱999) or Starter Care.",
  },
];

export function OnboardingChecklistApp() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [bizName, setBizName] = useState("");
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const toggle = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPct = Math.round(
    (checkedIds.length / CHECKLIST_ITEMS.length) * 100
  );

  const hasViber = Boolean(STUDIO_CONFIG.viberNumber.trim());

  const summaryText = useMemo(() => {
    const lines = CHECKLIST_ITEMS.map(
      (item) => `${checkedIds.includes(item.id) ? "[x]" : "[ ]"} ${item.title}`
    ).join("\n");
    const sendLine = hasViber
      ? `Send assets via Viber (${STUDIO_CONFIG.viberNumber}) or Messenger (${STUDIO_CONFIG.messengerUrl}).`
      : `Send assets via Messenger (${STUDIO_CONFIG.messengerUrl}) or Email (${STUDIO_CONFIG.email}).`;
    return `${STUDIO_CONFIG.name} — Asset Drop Checklist\nBusiness: ${
      bizName.trim() || "[Your Business Name]"
    }\nProgress: ${checkedIds.length}/${CHECKLIST_ITEMS.length} ready (${progressPct}%)\n\n${lines}\n\n${sendLine}`;
  }, [bizName, checkedIds, hasViber, progressPct]);

  const handleCopy = async () => {
    const ok = await copyToClipboard(summaryText);
    if (ok) {
      setCopied(true);
      setToast("Checklist summary copied ✓");
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0D0E0D]">
      <Toast message={toast} onClose={() => setToast(null)} />

      <header className="sticky top-0 z-30 border-b border-[#E5E5E3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" aria-label="Directmark Studio Home" className="shrink-0">
            <DirectmarkLogo variant="light" size="sm" />
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-3.5 text-xs font-semibold text-[#0D0E0D] hover:border-[#0D0E0D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Studio Home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Client Asset Drop Checklist
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0D0E0D] sm:text-5xl">
          Prepare your launch assets
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#525252] sm:text-base">
          Share these items once so we can launch your site in 3–5 business days with zero back-and-forth delays.
        </p>

        {/* Progress Bar */}
        <div className="mt-8 rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex-1 min-w-0">
              <label htmlFor="onboard-biz" className="mb-1 block text-xs font-semibold text-[#0D0E0D]">
                Business Name (Optional)
              </label>
              <input
                id="onboard-biz"
                type="text"
                value={bizName}
                onChange={(e) => setBizName(e.target.value)}
                placeholder="e.g., Casa Verde Private Villa"
                className="h-11 w-full max-w-sm rounded-xl border border-[#E5E5E3] bg-white px-3.5 text-base text-[#0D0E0D] focus:border-[#0D0E0D] focus:outline-none sm:text-sm"
              />
            </div>
            <div className="shrink-0 sm:text-right">
              <p className="font-mono text-2xl font-bold tabular-nums text-[#0D0E0D]">
                {checkedIds.length} / {CHECKLIST_ITEMS.length}
              </p>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                {progressPct}% Ready
              </p>
            </div>
          </div>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#E5E5E3]">
            <div
              className="h-full rounded-full bg-[#15803D] transition-all duration-200 ease-editorial"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Checklist Items */}
        <div className="mt-6 space-y-3">
          {CHECKLIST_ITEMS.map((item) => {
            const done = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggle(item.id)}
                className={`flex min-h-[68px] w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all duration-150 ease-editorial active:scale-[0.99] sm:p-5 ${
                  done
                    ? "border-[#15803D]/35 bg-[#F0FDF4]/60"
                    : "border-[#E5E5E3] bg-white hover:border-[#0D0E0D]"
                }`}
              >
                {done ? (
                  <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" />
                ) : (
                  <Square className="mt-0.5 h-5 w-5 shrink-0 text-[#737373]" />
                )}
                <div className="min-w-0">
                  <p
                    className={`font-display text-sm font-bold sm:text-base ${
                      done ? "text-[#15803D] line-through" : "text-[#0D0E0D]"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#525252]">
                    {item.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Copy Summary Box */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#0D0E0D] bg-white p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="font-display text-base font-bold text-[#0D0E0D]">
              Ready to share your progress?
            </p>
            <p className="mt-0.5 text-xs text-[#525252]">
              {hasViber
                ? "Copy your checklist summary and paste it into your active Viber or Messenger thread."
                : "Copy your checklist summary and send it via Messenger or Email."}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#166534] active:scale-[0.98]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span>Copied ✓</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Checklist Summary</span>
              </>
            )}
          </button>
        </div>
      </main>
    </div>
  );
}
