"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  Copy,
  MapPin,
  Phone,
  QrCode,
  Sparkles,
  Utensils,
  Wifi,
} from "lucide-react";
import { LIPA_FOOD_DIRECTORY } from "@/lib/mockData";
import { buildMessengerUrl, copyToClipboard } from "@/lib/utils";

interface GuestGuidebookTabProps {
  onNotify: (msg: string) => void;
}

const RULE_SECTIONS = [
  {
    id: "house",
    title: "House Rules & Quiet Hours",
    items: [
      "Check-in strictly follows your reserved slot time (early check-in add-on subject to clearance).",
      "No smoking inside air-conditioned bedrooms. Designated outdoor ashtrays near the gazebo.",
      "Please keep videoke volume moderated after 10:00 PM in respect of neighboring Lipa farms.",
      "Pets are welcome in outdoor garden areas (bring pet pads for indoor stays).",
    ],
  },
  {
    id: "pool",
    title: "Hot Spring Pool Regulations",
    items: [
      "Shower before entering the mineral pool; please avoid heavy oil-based sunscreens.",
      "No glass bottles or ceramic plates within 2 meters of the pool deck.",
      "Children must be supervised by an adult at all times (shallow ledge: 3 ft, deep end: 5 ft).",
    ],
  },
  {
    id: "checkout",
    title: "Check-Out Instructions",
    items: [
      "Kindly turn off all AC units, lights, and kitchen LPG valve before departure.",
      "Leave keys and remote controls on the teak dining table.",
      "Message caretaker Kuya Marco 30 minutes prior for a quick inspection.",
    ],
  },
];

export function GuestGuidebookTab({ onNotify }: GuestGuidebookTabProps) {
  const [openAccordion, setOpenAccordion] = useState<string>("house");

  const handleCopy = async (val: string, label: string) => {
    const ok = await copyToClipboard(val);
    if (ok) onNotify(`${label} copied: ${val}`);
  };

  const handleUpsell = async (service: string, price: string) => {
    const msg = `Hi Casa Verde Caretaker! In-stay request from Villa Guest:\n• ${service} (${price})\nPlease confirm ETA to the villa. Thank you!`;
    await copyToClipboard(msg);
    onNotify(`Request ready: ${service} (${price}) copied for Messenger.`);
    window.open(
      buildMessengerUrl("directmarkstudio", msg),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="space-y-6">
      {/* In-Villa Direct Booking Standee Preview */}
      <div className="rounded-2xl border border-[#15803D]/30 bg-[#F9F9F8] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
              <QrCode className="h-3.5 w-3.5" />
              In-Villa Room Standee Concept
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0D0E0D]">
              Love your stay? Book direct next time &amp; save 10%.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525252]">
              Skip third-party booking platform fees. Quote promo code{" "}
              <button
                type="button"
                onClick={() => handleCopy("DIRECT10", "Promo code")}
                className="inline-flex items-center gap-1 rounded border border-[#E5E5E3] bg-white px-2 py-0.5 font-mono text-xs font-bold text-[#15803D] hover:border-[#15803D]"
              >
                DIRECT10
                <Copy className="h-3 w-3" />
              </button>{" "}
              when booking directly with the property next visit.
            </p>
          </div>

          <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border border-[#E5E5E3] bg-white text-[#0D0E0D]">
            <QrCode className="h-10 w-10 text-[#15803D]" />
            <span className="mt-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#525252]">
              Direct10
            </span>
          </div>
        </div>
      </div>

      {/* Tap-to-Copy Wi-Fi Card */}
      <div className="rounded-2xl border border-[#E5E5E3] bg-white p-5">
        <div className="mb-3 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E3] bg-[#F9F9F8]">
            <Wifi className="h-4 w-4 text-[#15803D]" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-[#0D0E0D]">
              Villa Fiber Wi-Fi (100 Mbps)
            </h3>
            <p className="text-xs text-[#525252]">
              Tap either field to copy straight to clipboard
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => handleCopy("CasaVerde_Villa_5G", "Wi-Fi Network")}
            className="flex min-h-[54px] items-center justify-between rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-4 py-2.5 text-left hover:border-[#0D0E0D]"
          >
            <div>
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                Network (SSID)
              </span>
              <span className="font-mono text-sm font-semibold text-[#0D0E0D]">
                CasaVerde_Villa_5G
              </span>
            </div>
            <Copy className="h-4 w-4 text-[#15803D]" />
          </button>

          <button
            type="button"
            onClick={() => handleCopy("LipaGetaway2026", "Wi-Fi Password")}
            className="flex min-h-[54px] items-center justify-between rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-4 py-2.5 text-left hover:border-[#0D0E0D]"
          >
            <div>
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                Password
              </span>
              <span className="font-mono text-sm font-semibold text-[#0D0E0D]">
                LipaGetaway2026
              </span>
            </div>
            <Copy className="h-4 w-4 text-[#15803D]" />
          </button>
        </div>
      </div>

      {/* In-Stay Concierge Upsell Requests */}
      <div className="rounded-2xl border border-[#E5E5E3] bg-white p-5">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#15803D]" />
          <h3 className="font-display text-base font-bold text-[#0D0E0D]">
            One-Tap In-Stay Requests
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {[
            { label: "Request Ice Bag Delivery", price: "₱80 / bag" },
            { label: "Extend Videoke Hours", price: "₱300 / hr" },
            { label: "Request Fresh Towels", price: "₱150 / set" },
          ].map((req) => (
            <button
              key={req.label}
              type="button"
              onClick={() => handleUpsell(req.label, req.price)}
              className="flex min-h-[60px] flex-col items-start justify-center rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-4 py-3 text-left transition-colors hover:border-[#0D0E0D] hover:bg-white"
            >
              <span className="text-xs font-bold text-[#0D0E0D]">
                {req.label}
              </span>
              <span className="mt-0.5 font-mono text-[11px] font-semibold text-[#15803D]">
                {req.price} →
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Rules Accordion */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white">
        {RULE_SECTIONS.map((sec) => {
          const isOpen = openAccordion === sec.id;
          return (
            <div key={sec.id} className="border-b border-[#E5E5E3] last:border-b-0">
              <button
                type="button"
                onClick={() => setOpenAccordion(isOpen ? "" : sec.id)}
                className="flex min-h-[52px] w-full items-center justify-between px-5 py-3 text-left hover:bg-[#F9F9F8]"
              >
                <span className="font-display text-sm font-bold text-[#0D0E0D]">
                  {sec.title}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#525252] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <ul className="space-y-2 border-t border-[#E5E5E3] bg-[#F9F9F8] px-5 py-4 text-xs leading-relaxed text-[#525252]">
                  {sec.items.map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {/* Nearby Directory */}
      <div className="rounded-2xl border border-[#E5E5E3] bg-white p-5">
        <div className="mb-3 flex items-center gap-2">
          <Utensils className="h-4 w-4 text-[#15803D]" />
          <h3 className="font-display text-base font-bold text-[#0D0E0D]">
            Curated Lipa City Nearby Directory
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {LIPA_FOOD_DIRECTORY.map((spot) => (
            <div
              key={spot.name}
              className="rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-3.5"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-bold text-[#0D0E0D]">{spot.name}</p>
                <span className="shrink-0 rounded border border-[#E5E5E3] bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#525252]">
                  {spot.distance}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-[#525252]">
                {spot.category} · {spot.hours}
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#15803D]">
                {spot.phone.startsWith("09") ? (
                  <Phone className="h-3 w-3" />
                ) : (
                  <MapPin className="h-3 w-3" />
                )}
                {spot.phone}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
