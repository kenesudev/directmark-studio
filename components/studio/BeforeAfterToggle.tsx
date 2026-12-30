"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

export function BeforeAfterToggle() {
  const [mode, setMode] = useState<"after" | "before">("after");

  return (
    <div className="mt-8 rounded-2xl border border-[#E5E5E3] bg-white p-5 sm:p-7">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E3] pb-5 md:flex-row md:items-center">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#15803D]">
            Interactive Comparison
          </p>
          <h3 className="mt-1 font-display text-lg font-bold text-[#0D0E0D] sm:text-xl">
            See the 3-second difference on a guest&apos;s phone
          </h3>
        </div>

        <div
          className="inline-flex rounded-full border border-[#E5E5E3] bg-[#F9F9F8] p-1"
          role="tablist"
          aria-label="Compare typical setup vs Directmark Verified Hub"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "before"}
            onClick={() => setMode("before")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              mode === "before"
                ? "bg-[#0D0E0D] text-white"
                : "text-[#525252] hover:text-[#0D0E0D]"
            }`}
          >
            Typical FB / DM Chaos
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "after"}
            onClick={() => setMode("after")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              mode === "after"
                ? "bg-[#15803D] text-white"
                : "text-[#525252] hover:text-[#0D0E0D]"
            }`}
          >
            Directmark Verified Hub
          </button>
        </div>
      </div>

      {mode === "before" ? (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#525252]">
              <MessageCircle className="h-4 w-4" />
              <span>Typical Facebook Inbox</span>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-[#E5E5E3] bg-white px-3.5 py-2.5 text-[#0D0E0D]">
                &ldquo;Hi po available pa po Sat day tour for 14 pax? Magkano po?&rdquo;
              </div>
              <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-[#E5E5E3]/70 px-3.5 py-2.5 text-[#525252]">
                Seen 4 hrs ago · No reply yet
              </div>
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-[#E5E5E3] bg-white px-3.5 py-2.5 text-[#0D0E0D]">
                &ldquo;Pwede makita updated rates? Blurry po yung photo album...&rdquo;
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-3 rounded-xl border border-[#E5E5E3] bg-white p-5">
            {[
              "Guests wait hours for basic rate & date replies — and book elsewhere.",
              "Outdated photo albums & comment threads confuse real pricing.",
              "Imposter pages mimic your photos in comment sections to trick deposits.",
              "15%–25% of revenue keeps going to booking platforms and delivery apps.",
            ].map((pain) => (
              <div key={pain} className="flex items-start gap-2.5 text-sm text-[#525252]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#525252]" />
                <span>{pain}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#15803D]/30 bg-[#F0FDF4] p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified Official Hub
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#15803D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                Live Slots
              </span>
            </div>

            <div className="space-y-2 rounded-xl border border-[#15803D]/20 bg-white p-4 text-xs">
              <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-2">
                <span className="font-bold text-[#0D0E0D]">Sat · Day Tour (8am–5pm)</span>
                <span className="rounded-full bg-[#F0FDF4] px-2 py-0.5 font-mono text-[10px] font-bold text-[#15803D]">
                  OPEN
                </span>
              </div>
              <div className="flex justify-between text-[#525252]">
                <span>14 pax (2 extra guests included)</span>
                <span className="font-mono font-bold text-[#0D0E0D]">₱8,000</span>
              </div>
              <div className="flex justify-between text-[#15803D]">
                <span className="font-semibold">50% Deposit · Ref #CV-2701</span>
                <span className="font-mono font-bold">₱4,000</span>
              </div>
              <div className="pt-1.5">
                <span className="flex h-9 w-full items-center justify-center rounded-full bg-[#15803D] text-[11px] font-semibold text-white">
                  1-Tap Messenger / Viber Booking Slip →
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-3 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-5">
            {[
              "Guests check live Open / On Hold / Booked slots in 3 seconds, 24/7.",
              "Exact transparent quotes calculate pax & add-ons with zero DM ping-pong.",
              "Official Google Maps-linked hub & locked account name stop fake pages.",
              "100% direct booking and ordering — zero guest apps or middleman fees.",
            ].map((win) => (
              <div key={win} className="flex items-start gap-2.5 text-sm text-[#0D0E0D]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                <span>{win}</span>
              </div>
            ))}
            <div className="pt-1 font-mono text-[11px] font-medium text-[#525252]">
              <Smartphone className="mr-1 inline h-3.5 w-3.5 text-[#15803D]" />
              Updates live from your phone in 10 seconds.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
