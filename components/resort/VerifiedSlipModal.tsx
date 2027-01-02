"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Lock,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { ResortAddOn, ResortSlotDefinition, VerifiedPaymentAccount } from "@/lib/types";
import {
  buildMessengerUrl,
  buildViberUrl,
  copyToClipboard,
  formatDisplayDate,
  formatPHP,
  generateBookingRef,
} from "@/lib/utils";

interface VerifiedSlipModalProps {
  isOpen: boolean;
  dateKey: string;
  slot: ResortSlotDefinition;
  baseRate: number;
  guests: number;
  extraPaxCount: number;
  extraPaxFee: number;
  selectedAddOns: ResortAddOn[];
  totalAmount: number;
  downpayment: number;
  verifiedPaymentAccount?: VerifiedPaymentAccount;
  lang?: "en" | "tl";
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function VerifiedSlipModal({
  isOpen,
  dateKey,
  slot,
  baseRate,
  guests,
  extraPaxCount,
  extraPaxFee,
  selectedAddOns,
  totalAmount,
  downpayment,
  verifiedPaymentAccount = {
    label: "Official Registered Account",
    accountName: "Casa Verde Private Villas (Demo Account)",
    reviewUrl: "",
  },
  lang = "en",
  onClose,
  onNotify,
}: VerifiedSlipModalProps) {
  const [guestName, setGuestName] = useState("");
  const [guestMobile, setGuestMobile] = useState("");

  if (!isOpen) return null;

  const refCode = generateBookingRef(dateKey, slot.id);
  const displayDate = formatDisplayDate(dateKey);

  const addOnLines =
    selectedAddOns.length > 0
      ? selectedAddOns
          .map((a) => `   - ${a.label}: +${formatPHP(a.price)}`)
          .join("\n")
      : "   - None";

  const slipText = `${
    lang === "tl"
      ? "Hi Casa Verde! Narito po ang aming kumpirmadong booking details:\n\n"
      : ""
  }====================================
*CASA VERDE PRIVATE VILLA*
${lang === "tl" ? "OFFICIAL VERIFIED BOOKING SLIP (Taglish)" : "OFFICIAL VERIFIED BOOKING SLIP"}
Ref Code: ${refCode}
Concept Demo · Illustrative Only
====================================
Guest: ${guestName || "[Your Name]"} (${guestMobile || "09XX-XXX-XXXX"})
Date: ${displayDate}
Slot: ${slot.label} (${slot.hours})
Headcount: ${guests} Pax${
    extraPaxCount > 0
      ? ` (${extraPaxCount} extra @ +${formatPHP(extraPaxFee)})`
      : " (Within base pax)"
  }
------------------------------------
Base Slot Rate: ${formatPHP(baseRate)}
Extra Guests Fee: ${formatPHP(extraPaxFee)}
Optional Add-ons:
${addOnLines}
------------------------------------
TOTAL RENTAL FEE: ${formatPHP(totalAmount)}
50% RESERVATION DEPOSIT: ${formatPHP(downpayment)}
Balance on Check-in: ${formatPHP(totalAmount - downpayment)}
------------------------------------
VERIFICATION NOTICE:
Only confirm reservations through the official registered property account name matching this verified hub.
====================================`;

  const handleCopy = async () => {
    const ok = await copyToClipboard(slipText);
    if (ok) onNotify(`Verified slip ${refCode} copied to clipboard.`);
  };

  const handleSend = async () => {
    await copyToClipboard(slipText);
    onNotify(`Slip ${refCode} copied! Opening Messenger.`);
    window.open(
      buildMessengerUrl("directmarkstudio", slipText),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0D0E0D]/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border border-[#E5E5E3] bg-white sm:rounded-2xl">
        <div className="flex items-start justify-between border-b border-[#E5E5E3] bg-[#F9F9F8] px-5 py-4">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
              <ShieldCheck className="h-3 w-3" />
              Official Verified Booking Hub
            </span>
            <h2 className="mt-1 font-display text-lg font-bold text-[#0D0E0D]">
              Official Reservation Slip
            </h2>
            <p className="text-xs font-medium text-[#525252]">
              Reference: <strong className="font-mono text-[#0D0E0D]">{refCode}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E3] bg-white text-[#525252]"
            aria-label="Close slip"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {/* Generic Anti-Scam Payment-Name Verification Notice */}
          <div className="rounded-xl border border-[#15803D]/30 bg-[#F0FDF4] p-4">
            <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
              <Lock className="h-3.5 w-3.5" />
              <span>Verify the Recipient Name Before Paying</span>
            </div>
            <ul className="space-y-1.5 text-xs text-[#0D0E0D]">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                <span>
                  <strong>{verifiedPaymentAccount.label}:</strong>{" "}
                  {verifiedPaymentAccount.accountName}
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                <span>
                  Always match the exact registered account name displayed on the property&apos;s official website before sending any reservation deposit.
                </span>
              </li>
            </ul>
            <p className="mt-2.5 border-t border-[#15803D]/15 pt-2 text-[11px] leading-relaxed text-[#525252]">
              Concept showcase note: Ignore unverified comments or personal accounts impersonating the resort on social media.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="resort-guest-name"
                className="mb-1 block text-xs font-semibold text-[#0D0E0D]"
              >
                Guest Full Name
              </label>
              <input
                id="resort-guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Juan Dela Cruz"
                className="h-11 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-xs focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="resort-guest-phone"
                className="mb-1 block text-xs font-semibold text-[#0D0E0D]"
              >
                Mobile / Viber Number
              </label>
              <input
                id="resort-guest-phone"
                type="tel"
                value={guestMobile}
                onChange={(e) => setGuestMobile(e.target.value)}
                placeholder="0917-XXX-XXXX"
                className="h-11 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-xs focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 text-xs">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
              Reservation Breakdown
            </p>
            <div className="flex justify-between">
              <span className="text-[#525252]">Date</span>
              <span className="font-semibold text-[#0D0E0D]">{displayDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#525252]">Slot</span>
              <span className="font-semibold text-[#0D0E0D]">{slot.label}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#525252]">Guests</span>
              <span className="font-semibold text-[#0D0E0D]">{guests} pax</span>
            </div>
            <div className="flex justify-between border-t border-[#E5E5E3] pt-2">
              <span className="text-[#525252]">Total Fee</span>
              <span className="font-mono font-semibold text-[#0D0E0D]">
                {formatPHP(totalAmount)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="font-bold text-[#15803D]">50% Deposit</span>
              <span className="font-mono font-bold text-[#15803D]">
                {formatPHP(downpayment)}
              </span>
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                Verified Booking Slip Text
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#15803D] hover:underline"
              >
                <Copy className="h-3 w-3" />
                Copy
              </button>
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-3 font-mono text-[10px] leading-relaxed text-[#0D0E0D]">
              {slipText}
            </pre>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 border-t border-[#E5E5E3] bg-white px-5 py-3.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleSend}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#15803D] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send via Messenger</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-80" />
          </button>
          <a
            href={buildViberUrl(slipText)}
            className="flex h-12 items-center justify-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-4 text-xs font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
          >
            <Phone className="h-4 w-4" />
            <span>Send via Viber</span>
          </a>
        </div>
      </div>
    </div>
  );
}
