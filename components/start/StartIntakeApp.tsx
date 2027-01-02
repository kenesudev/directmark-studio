"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { DirectmarkLogo } from "@/components/ui/DirectmarkLogo";
import { Toast } from "@/components/ui/Toast";
import {
  buildMessengerUrl,
  buildViberChatUrl,
  copyToClipboard,
} from "@/lib/utils";
import { STUDIO_CONFIG } from "@/src/config/studio";

const BUSINESS_TYPES = [
  "Private Resort / Pool Villa",
  "Cafe / Restaurant / Bakery",
  "Pickleball / Sports Court",
  "Accredited Tour / Van Transfer",
  "Clinic / Salon / Pet / Gym",
  "Events Venue / Catering",
  "Other Local Business",
];

const PACKAGE_OPTIONS = [
  { label: "Verified Listing + Location Link", price: "₱499 / yr" },
  { label: "Digital Menu + Printable QR PDF", price: "₱799" },
  { label: "Branded Official Link-in-Bio", price: "₱999" },
  { label: "Google Maps Rescue + Review Link", price: "₱999" },
  { label: "Quick-Launch 1-Page Site", price: "₱1,499" },
  { label: "Digital Event RSVP Micro-Site", price: "₱1,999" },
  { label: "Starter Official Site", price: "₱1,999 – ₱3,499" },
  { label: "Founding Partner Cohort (3 Slots)", price: "₱6,500 (Reg. ₱8,500)" },
  { label: "Direct Booking / Order System", price: "₱4,999 – ₱8,500" },
  { label: "Accredited Tour & Van Transfer Hub", price: "₱4,999 – ₱8,500" },
  { label: "Full Digital Flagship", price: "₱10,500 – ₱16,500" },
  { label: "Combo Multi-Revenue Hub", price: "₱12,500 – ₱18,500" },
  { label: "Multi-Branch / Villa Compound Hub", price: "₱14,500 – ₱24,000" },
  { label: "Not sure yet — Recommend best fit", price: "Free Guidance" },
];

const TIMELINES = [
  "ASAP (this week)",
  "Within 2–3 weeks",
  "Just exploring a free preview",
];

export function StartIntakeApp() {
  const [bizType, setBizType] = useState(BUSINESS_TYPES[0]);
  const [pkg, setPkg] = useState("Founding Partner Cohort (3 Slots)");
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [bizName, setBizName] = useState("");
  const [socialLink, setSocialLink] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const hasViber = Boolean(STUDIO_CONFIG.viberNumber.trim());

  const briefText = `Hi ${STUDIO_CONFIG.name}! Here's my 60-second project brief:

Business Name: ${bizName.trim() || "[To be shared]"}
Business Type: ${bizType}
Goal / Package: ${pkg}
Target Timeline: ${timeline}
FB / IG / Maps Link: ${socialLink.trim() || "[To be shared]"}
Best Contact: ${contact.trim() || "[To be shared]"}${
    notes.trim() ? `\nNotes: ${notes.trim()}` : ""
  }

Looking forward to seeing a free mobile preview!`;

  const handleCopy = async () => {
    const ok = await copyToClipboard(briefText);
    if (ok) {
      setCopied(true);
      setToast("Brief copied ✓");
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0D0E0D]">
      <Toast message={toast} onClose={() => setToast(null)} />

      <header className="sticky top-0 z-30 border-b border-[#E5E5E3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" aria-label="Directmark Studio Home" className="shrink-0">
            <DirectmarkLogo variant="light" size="sm" />
          </Link>
          <div className="flex items-center gap-2.5">
            <Link
              href="/verified"
              className="hidden min-h-[40px] items-center rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-3.5 text-xs font-semibold text-[#0D0E0D] hover:border-[#0D0E0D] sm:inline-flex"
            >
              Verified Directory
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-[#E5E5E3] bg-white px-3.5 text-xs font-semibold text-[#0D0E0D] hover:border-[#0D0E0D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Home</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            60-Second Guided Intake
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0D0E0D] sm:text-5xl">
            Start your free custom preview
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
            Pick your business type, goal, and timeline below to generate a clean inquiry brief — zero long forms, zero sales pressure.{" "}
            {hasViber
              ? "Send via Viber or Messenger in one tap."
              : "Send via Messenger or Email in one tap."}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {/* Step 1: Business Type */}
            <section className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-5 sm:p-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
                Step 01 · Business Type
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {BUSINESS_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setBizType(type)}
                    className={`min-h-[44px] rounded-full border px-4 text-xs font-semibold transition-all duration-150 ease-editorial active:scale-[0.98] ${
                      bizType === type
                        ? "border-[#0D0E0D] bg-[#0D0E0D] text-white"
                        : "border-[#E5E5E3] bg-white text-[#0D0E0D] hover:border-[#0D0E0D]"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </section>

            {/* Step 2: Goal / Package */}
            <section className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-5 sm:p-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
                Step 02 · Goal or Package
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {PACKAGE_OPTIONS.map((opt) => {
                  const active = pkg === opt.label;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setPkg(opt.label)}
                      className={`flex min-h-[54px] flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150 ease-editorial active:scale-[0.98] ${
                        active
                          ? "border-[#15803D] bg-[#F0FDF4] text-[#0D0E0D]"
                          : "border-[#E5E5E3] bg-white text-[#0D0E0D] hover:border-[#0D0E0D]"
                      }`}
                    >
                      <span className="text-xs font-bold leading-snug">{opt.label}</span>
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-[#15803D]">
                        {opt.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 3: Timeline */}
            <section className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-5 sm:p-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
                Step 03 · Timeline
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {TIMELINES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimeline(t)}
                    className={`min-h-[44px] rounded-full border px-4 text-xs font-semibold transition-all duration-150 ease-editorial active:scale-[0.98] ${
                      timeline === t
                        ? "border-[#0D0E0D] bg-[#0D0E0D] text-white"
                        : "border-[#E5E5E3] bg-white text-[#0D0E0D] hover:border-[#0D0E0D]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </section>

            {/* Step 4: Business Details */}
            <section className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-5 sm:p-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
                Step 04 · Business Name &amp; Link
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="start-biz" className="mb-1 block text-xs font-semibold">
                    Business Name
                  </label>
                  <input
                    id="start-biz"
                    type="text"
                    value={bizName}
                    onChange={(e) => setBizName(e.target.value)}
                    placeholder="e.g., Casa Verde Villa"
                    className="h-12 w-full rounded-xl border border-[#E5E5E3] bg-white px-3.5 text-base text-[#0D0E0D] focus:border-[#0D0E0D] focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="start-contact" className="mb-1 block text-xs font-semibold">
                    Best Mobile / Email
                  </label>
                  <input
                    id="start-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="09XX-XXX-XXXX or email"
                    className="h-12 w-full rounded-xl border border-[#E5E5E3] bg-white px-3.5 text-base text-[#0D0E0D] focus:border-[#0D0E0D] focus:outline-none sm:text-sm"
                  />
                </div>
              </div>
              <div className="mt-3">
                <label htmlFor="start-link" className="mb-1 block text-xs font-semibold">
                  Facebook / Instagram / Google Maps Link
                </label>
                <input
                  id="start-link"
                  type="text"
                  value={socialLink}
                  onChange={(e) => setSocialLink(e.target.value)}
                  placeholder="facebook.com/yourpage"
                  className="h-12 w-full rounded-xl border border-[#E5E5E3] bg-white px-3.5 text-base text-[#0D0E0D] focus:border-[#0D0E0D] focus:outline-none sm:text-sm"
                />
              </div>
              <div className="mt-3">
                <label htmlFor="start-notes" className="mb-1 block text-xs font-semibold">
                  Optional Notes
                </label>
                <textarea
                  id="start-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any specific features, rates, or launch date?"
                  className="w-full rounded-xl border border-[#E5E5E3] bg-white p-3.5 text-base text-[#0D0E0D] focus:border-[#0D0E0D] focus:outline-none sm:text-sm"
                />
              </div>
            </section>
          </div>

          {/* Live Brief Summary Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-[#0D0E0D] bg-white p-5 sm:p-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#15803D]">
                Ready to Send
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#0D0E0D]">
                Your Pre-Formatted Brief
              </h2>

              <pre className="mt-4 whitespace-pre-wrap break-words rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 font-mono text-[11px] leading-relaxed text-[#0D0E0D]">
                {briefText}
              </pre>

              <div className="mt-4 space-y-2.5">
                <a
                  href={buildMessengerUrl(STUDIO_CONFIG.messengerHandle, briefText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#166534] active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send via Messenger</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-85" />
                </a>

                {hasViber ? (
                  <a
                    href={buildViberChatUrl(STUDIO_CONFIG.viberNumber)}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0D0E0D] px-5 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#1F201F] active:scale-[0.98]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Send via Viber</span>
                  </a>
                ) : (
                  <a
                    href={`mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(
                      `Project Brief — ${bizName.trim() || bizType}`
                    )}&body=${encodeURIComponent(briefText)}`}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0D0E0D] px-5 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#1F201F] active:scale-[0.98]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send via Email</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-5 text-xs font-semibold text-[#0D0E0D] transition-all duration-150 ease-editorial hover:bg-[#F9F9F8] active:scale-[0.98]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#15803D]" />
                      <span>Copied ✓</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-[#525252]">
                RA 10173 Notice: Your inquiry details are used solely to prepare your custom preview and reply under our{" "}
                <Link href="/privacy" className="font-semibold text-[#0D0E0D] underline">
                  Privacy Policy
                </Link>
                .
              </p>

              <Link
                href="/onboarding"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:underline"
              >
                <span>Already approved? Open Asset Checklist</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
