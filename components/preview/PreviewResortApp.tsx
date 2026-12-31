"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  Lock,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  QrCode,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
  Wifi,
  X,
} from "lucide-react";
import { SlotCalendar } from "@/components/resort/SlotCalendar";
import { Toast } from "@/components/ui/Toast";
import { RESORT_ADDONS, RESORT_SLOTS } from "@/lib/mockData";
import { ResortBookingsMap, ResortSlotType } from "@/lib/types";
import {
  buildMessengerUrl,
  buildViberUrl,
  copyToClipboard,
  formatDisplayDate,
  formatPHP,
  generateBookingRef,
  toDateKey,
} from "@/lib/utils";
import { ResortPreviewConfig } from "@/src/data/previews/types";

interface PreviewResortAppProps {
  config: ResortPreviewConfig;
}

const RULE_SECTIONS = [
  {
    id: "house",
    title: "House Rules & Quiet Hours",
    items: [
      "Check-in strictly follows your reserved slot time (early check-in add-on subject to clearance).",
      "No smoking inside air-conditioned bedrooms. Designated outdoor ashtrays near the pavilion.",
      "Please keep videoke and outdoor music moderated after 10:00 PM.",
      "Pets are welcome in outdoor garden areas with proper pet pads indoors.",
    ],
  },
  {
    id: "pool",
    title: "Pool & Pavilion Guidelines",
    items: [
      "Quick shower before entering the heated mineral pool.",
      "No glass bottles or ceramic plates within 2 meters of the pool deck.",
      "Children must be supervised by an adult at all times.",
    ],
  },
  {
    id: "checkout",
    title: "Check-Out Checklist",
    items: [
      "Turn off AC units, lights, and kitchen LPG valve before departure.",
      "Leave keys and remotes on the dining table.",
      "Notify the caretaker 30 minutes prior for a quick inspection.",
    ],
  },
];

export function PreviewResortApp({ config }: PreviewResortAppProps) {
  const defaultDate = useMemo(() => {
    const dt = new Date();
    dt.setDate(dt.getDate() + 3);
    return dt;
  }, []);

  const bookings: ResortBookingsMap = useMemo(() => {
    const map: ResortBookingsMap = {};
    const base = new Date();
    for (const [offsetStr, slots] of Object.entries(config.bookedOffsetDays)) {
      const offset = Number(offsetStr);
      if (Number.isNaN(offset)) continue;
      const dt = new Date(
        base.getFullYear(),
        base.getMonth(),
        base.getDate() + offset
      );
      map[toDateKey(dt.getFullYear(), dt.getMonth(), dt.getDate())] = slots;
    }
    return map;
  }, [config.bookedOffsetDays]);

  const [activeTab, setActiveTab] = useState<"book" | "guide">("book");
  const [viewYear, setViewYear] = useState(defaultDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(defaultDate.getMonth());
  const [selectedDateKey, setSelectedDateKey] = useState(() =>
    toDateKey(
      defaultDate.getFullYear(),
      defaultDate.getMonth(),
      defaultDate.getDate()
    )
  );
  const [selectedSlotId, setSelectedSlotId] =
    useState<ResortSlotType>("day_tour");
  const [guests, setGuests] = useState(12);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [slipOpen, setSlipOpen] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestMobile, setGuestMobile] = useState("");
  const [openAccordion, setOpenAccordion] = useState("house");
  const [toast, setToast] = useState<string | null>(null);

  const bookedSlotsForDate = bookings[selectedDateKey] ?? [];
  const selectedSlotBooked = bookedSlotsForDate.includes(selectedSlotId);
  const activeSlot =
    RESORT_SLOTS.find((s) => s.id === selectedSlotId) ?? RESORT_SLOTS[0];
  const baseRate = config.rates[selectedSlotId];
  const extraPaxCount = Math.max(0, guests - activeSlot.basePax);
  const extraPaxFee = extraPaxCount * config.rates.extraPaxRate;
  const selectedAddOns = RESORT_ADDONS.filter((a) =>
    selectedAddOnIds.includes(a.id)
  );
  const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + a.price, 0);
  const totalAmount = baseRate + extraPaxFee + addOnsTotal;
  const downpayment = Math.round(totalAmount * 0.5);

  const claimUrl = buildMessengerUrl(
    "directmarkstudio",
    `Hi Directmark Studio! I viewed the private preview for ${config.propertyName} (/preview/${config.slug}) and would like to launch it for our resort.`
  );

  const refCode = generateBookingRef(selectedDateKey, activeSlot.id).replace(
    "CV-",
    `${config.propertyName
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase()}-`
  );

  const payoutText = config.payoutAccounts
    .map((p) => `• ${p.bankLabel}: ${p.accountName} (${p.accountMask})`)
    .join("\n");

  const slipText = `====================================
*${config.propertyName.toUpperCase()}*
OFFICIAL VERIFIED BOOKING SLIP
Ref Code: ${refCode}
Verified Link: ${config.verifiedDomain}
====================================
Guest: ${guestName || "[Your Name]"} (${guestMobile || "09XX-XXX-XXXX"})
Date: ${formatDisplayDate(selectedDateKey)}
Slot: ${activeSlot.label} (${activeSlot.hours})
Headcount: ${guests} Pax${
    extraPaxCount > 0
      ? ` (${extraPaxCount} extra @ +${formatPHP(extraPaxFee)})`
      : " (Within base pax)"
  }
------------------------------------
Base Slot Rate: ${formatPHP(baseRate)}
Extra Guests Fee: ${formatPHP(extraPaxFee)}
Optional Add-ons: ${
    selectedAddOns.length > 0
      ? selectedAddOns
          .map((a) => `\n   - ${a.label}: +${formatPHP(a.price)}`)
          .join("")
      : "None"
  }
------------------------------------
TOTAL RENTAL FEE: ${formatPHP(totalAmount)}
50% RESERVATION DEPOSIT: ${formatPHP(downpayment)}
Balance on Check-in: ${formatPHP(totalAmount - downpayment)}
------------------------------------
VERIFICATION NOTICE:
${payoutText}
*Always confirm the exact registered account name before transferring.*
====================================`;

  const handleSelectDate = (dateKey: string) => {
    setSelectedDateKey(dateKey);
    const taken = bookings[dateKey] ?? [];
    if (taken.includes(selectedSlotId)) {
      const firstOpen = RESORT_SLOTS.find((s) => !taken.includes(s.id));
      if (firstOpen) setSelectedSlotId(firstOpen.id);
    }
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleCopy = async (text: string, label: string) => {
    const ok = await copyToClipboard(text);
    if (ok) setToast(`${label} copied.`);
  };

  const handleSendSlip = async () => {
    await copyToClipboard(slipText);
    setToast(`Verified slip ${refCode} copied! Opening Messenger.`);
    window.open(
      buildMessengerUrl(config.messengerHandle, slipText),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleUpsell = async (service: string, price: string) => {
    const msg = `Hi ${config.propertyName}! In-stay request:\n• ${service} (${price})`;
    await copyToClipboard(msg);
    setToast(`Request copied: ${service} (${price})`);
    window.open(
      buildMessengerUrl(config.messengerHandle, msg),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="min-h-screen bg-white pb-28 text-[#0D0E0D]">
      <Toast message={toast} onClose={() => setToast(null)} />

      {/* Private 7-day auto-expiry draft preview bar */}
      <div className="sticky top-0 z-30 border-b border-[#E5E5E3] bg-[#0D0E0D] text-white">
        <div className="mx-auto flex min-h-[44px] max-w-6xl items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
          <Link
            href="/"
            className="inline-flex min-h-[32px] shrink-0 items-center gap-1.5 text-xs font-medium text-white/80 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Directmark</span>
          </Link>

          <p className="min-w-0 flex-1 truncate text-center text-[11px] text-white/90 sm:text-xs">
            <span className="font-semibold text-white md:hidden">
              Private draft · Expires in 7 days
            </span>
            <span className="hidden font-semibold text-white md:inline">
              Private draft preview prepared exclusively for {config.propertyName}
            </span>
            <span className="hidden md:inline">
              {" "}
              · Auto-expires in 7 days
            </span>
            <span className="hidden lg:inline">
              {" "}
              · Unlisted · Reply &ldquo;Remove&rdquo; to delete immediately
            </span>
          </p>

          <a
            href={claimUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-full bg-[#15803D] px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            <span>Claim Build</span>
            <ExternalLink className="h-3 w-3 opacity-85" />
          </a>
        </div>
      </div>

      {/* Editorial Hero Gallery */}
      <section className="border-b border-[#E5E5E3] bg-[#F9F9F8]">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5E5E3] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0D0E0D]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#15803D]" />
            <span>{config.preparedForNote}</span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 overflow-hidden rounded-2xl sm:h-[420px] sm:grid-cols-12 lg:h-[460px]">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white sm:col-span-8 sm:aspect-auto sm:h-full">
              <img
                src={config.heroImages[0]}
                alt={`${config.propertyName} pool and villa`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:col-span-4 sm:h-full sm:grid-cols-1 sm:grid-rows-2">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white sm:aspect-auto sm:h-full">
                <img
                  src={config.heroImages[1]}
                  alt={`${config.propertyName} suite interior`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white sm:aspect-auto sm:h-full">
                <img
                  src={config.heroImages[2]}
                  alt={`${config.propertyName} dining pavilion`}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Official Verified Direct Hub</span>
              </div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#0D0E0D] sm:text-4xl">
                {config.propertyName}
              </h1>
              <p className="mt-1 text-sm text-[#525252]">{config.tagline}</p>
              <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#525252]">
                <MapPin className="h-4 w-4 text-[#15803D]" />
                {config.location} · {config.distanceNote}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 md:max-w-md md:justify-end">
              {config.amenities.map((chip) => (
                <span
                  key={chip}
                  className="rounded-md border border-[#E5E5E3] bg-white px-2.5 py-1 text-[11px] font-medium text-[#0D0E0D]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dual Tab Switcher */}
      <div className="sticky top-[44px] z-20 border-b border-[#E5E5E3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl gap-2 px-4 py-2.5 sm:px-6">
          <button
            type="button"
            onClick={() => setActiveTab("book")}
            className={`inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-3 text-xs font-semibold transition-colors sm:flex-none sm:px-5 sm:text-sm ${
              activeTab === "book"
                ? "border-[#15803D] bg-[#15803D] text-white"
                : "border-[#E5E5E3] bg-[#F9F9F8] text-[#525252] hover:text-[#0D0E0D]"
            }`}
          >
            <Calendar className="h-4 w-4 shrink-0" />
            <span>Book Direct</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("guide")}
            className={`inline-flex h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-xs font-semibold transition-colors sm:flex-none sm:gap-2 sm:px-5 sm:text-sm ${
              activeTab === "guide"
                ? "border-[#15803D] bg-[#15803D] text-white"
                : "border-[#E5E5E3] bg-[#F9F9F8] text-[#525252] hover:text-[#0D0E0D]"
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            <span className="sm:hidden">Guidebook (-10%)</span>
            <span className="hidden sm:inline">Guest Guidebook (Save 10%)</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === "guide" ? (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#15803D]/30 bg-[#F9F9F8] p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                    <QrCode className="h-3.5 w-3.5" />
                    In-Villa Room Standee Concept
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0D0E0D]">
                    Love your stay at {config.propertyName}? Book direct &amp; save 10%.
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                    Skip third-party booking platform fees. Quote promo code{" "}
                    <button
                      type="button"
                      onClick={() => handleCopy(config.promoCode, "Promo code")}
                      className="inline-flex items-center gap-1 rounded border border-[#E5E5E3] bg-white px-2 py-0.5 font-mono text-xs font-bold text-[#15803D] hover:border-[#15803D]"
                    >
                      {config.promoCode}
                      <Copy className="h-3 w-3" />
                    </button>{" "}
                    on your next direct Messenger reservation.
                  </p>
                </div>

                <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border border-[#E5E5E3] bg-white">
                  <QrCode className="h-10 w-10 text-[#15803D]" />
                  <span className="mt-1 font-mono text-[9px] font-semibold uppercase text-[#525252]">
                    {config.promoCode}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5E5E3] bg-white p-5">
              <div className="mb-3 flex items-center gap-2">
                <Wifi className="h-4 w-4 text-[#15803D]" />
                <h3 className="font-display text-base font-bold text-[#0D0E0D]">
                  Tap-to-Copy Villa Wi-Fi
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleCopy(config.wifiSsid, "Wi-Fi SSID")}
                  className="flex min-h-[52px] items-center justify-between rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-4 py-2.5 text-left hover:border-[#0D0E0D]"
                >
                  <div>
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                      Network (SSID)
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#0D0E0D]">
                      {config.wifiSsid}
                    </span>
                  </div>
                  <Copy className="h-4 w-4 text-[#15803D]" />
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(config.wifiPassword, "Wi-Fi Password")}
                  className="flex min-h-[52px] items-center justify-between rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-4 py-2.5 text-left hover:border-[#0D0E0D]"
                >
                  <div>
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                      Password
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#0D0E0D]">
                      {config.wifiPassword}
                    </span>
                  </div>
                  <Copy className="h-4 w-4 text-[#15803D]" />
                </button>
              </div>
            </div>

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

            <div className="overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white">
              {RULE_SECTIONS.map((sec) => {
                const isOpen = openAccordion === sec.id;
                return (
                  <div
                    key={sec.id}
                    className="border-b border-[#E5E5E3] last:border-b-0"
                  >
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

            <div className="rounded-2xl border border-[#E5E5E3] bg-white p-5">
              <div className="mb-3 flex items-center gap-2">
                <Utensils className="h-4 w-4 text-[#15803D]" />
                <h3 className="font-display text-base font-bold text-[#0D0E0D]">
                  Nearby Directory
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {config.nearbySpots.map((spot) => (
                  <div
                    key={spot.name}
                    className="rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-bold text-[#0D0E0D]">
                        {spot.name}
                      </p>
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
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <SlotCalendar
                year={viewYear}
                monthIndex={viewMonth}
                selectedDateKey={selectedDateKey}
                bookings={bookings}
                onSelectDate={handleSelectDate}
                onPrevMonth={handlePrevMonth}
                onNextMonth={handleNextMonth}
                mode="guest"
              />

              <div className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                      Step 2 · Choose Slot
                    </p>
                    <h3 className="font-display text-base font-bold text-[#0D0E0D]">
                      {formatDisplayDate(selectedDateKey)}
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-[#525252]">
                    {4 - bookedSlotsForDate.length} of 4 slots open
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {RESORT_SLOTS.map((slot) => {
                    const isBooked = bookedSlotsForDate.includes(slot.id);
                    const isSelected = selectedSlotId === slot.id && !isBooked;
                    const rate = config.rates[slot.id];

                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={isBooked}
                        onClick={() => setSelectedSlotId(slot.id)}
                        className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                          isBooked
                            ? "cursor-not-allowed border-[#E5E5E3] bg-white opacity-55"
                            : isSelected
                              ? "border-[#15803D] bg-white ring-1 ring-[#15803D]/25"
                              : "border-[#E5E5E3] bg-white hover:border-[#0D0E0D]"
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-display text-sm font-bold text-[#0D0E0D]">
                              {slot.label}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                                isBooked
                                  ? "bg-[#E5E5E3] text-[#525252]"
                                  : isSelected
                                    ? "bg-[#15803D] text-white"
                                    : "bg-[#F0FDF4] text-[#15803D]"
                              }`}
                            >
                              {isBooked ? "Booked" : isSelected ? "Selected" : "Open"}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] font-semibold text-[#525252]">
                            {slot.hours}
                          </p>
                          <p className="mt-1.5 text-[11px] leading-snug text-[#525252]">
                            {slot.description}
                          </p>
                        </div>

                        <div className="mt-3 flex items-baseline justify-between border-t border-[#E5E5E3] pt-2.5">
                          <span className="font-mono text-base font-bold text-[#0D0E0D]">
                            {formatPHP(rate)}
                          </span>
                          <span className="text-[10px] text-[#525252]">
                            Base {slot.basePax} pax
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-[#E5E5E3] bg-white p-5 sm:p-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                  Step 3 · Instant Estimate
                </p>
                <h3 className="mt-0.5 font-display text-xl font-bold text-[#0D0E0D]">
                  Direct Rate Calculator
                </h3>

                <div className="mt-5 flex items-center justify-between rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-3.5">
                  <div className="flex items-center gap-2.5">
                    <Users className="h-4 w-4 text-[#15803D]" />
                    <div>
                      <p className="text-xs font-bold text-[#0D0E0D]">
                        Total Guests
                      </p>
                      <p className="text-[11px] text-[#525252]">
                        Base {activeSlot.basePax} pax · +
                        {formatPHP(config.rates.extraPaxRate)}/extra head
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 rounded-lg border border-[#E5E5E3] bg-white">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="flex h-10 w-10 items-center justify-center text-[#0D0E0D]"
                      aria-label="Decrease guests"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-7 text-center font-mono text-sm font-bold">
                      {guests}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(22, g + 1))}
                      className="flex h-10 w-10 items-center justify-center text-[#0D0E0D]"
                      aria-label="Increase guests"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0D0E0D]">
                    Optional Add-ons
                  </p>
                  <div className="space-y-2">
                    {RESORT_ADDONS.map((addon) => {
                      const active = selectedAddOnIds.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddOn(addon.id)}
                          className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                            active
                              ? "border-[#15803D] bg-[#F0FDF4]"
                              : "border-[#E5E5E3] bg-[#F9F9F8] hover:bg-white"
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span
                              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                active
                                  ? "border-[#15803D] bg-[#15803D] text-white"
                                  : "border-[#A3A3A3] bg-white"
                              }`}
                            >
                              {active && <Check className="h-3 w-3" />}
                            </span>
                            <div>
                              <span className="block text-xs font-bold text-[#0D0E0D]">
                                {addon.label}
                              </span>
                              <span className="block text-[10px] text-[#525252]">
                                {addon.description}
                              </span>
                            </div>
                          </div>
                          <span className="shrink-0 font-mono text-xs font-bold text-[#0D0E0D]">
                            +{formatPHP(addon.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t border-[#E5E5E3] pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#525252]">{activeSlot.label}</span>
                    <span className="font-mono font-semibold text-[#0D0E0D]">
                      {formatPHP(baseRate)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#525252]">
                      Extra Guests ({extraPaxCount} pax)
                    </span>
                    <span className="font-mono font-semibold text-[#0D0E0D]">
                      {formatPHP(extraPaxFee)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#525252]">Selected Add-ons</span>
                    <span className="font-mono font-semibold text-[#0D0E0D]">
                      {formatPHP(addOnsTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#E5E5E3] pt-3 text-base font-bold text-[#0D0E0D]">
                    <span>Total Rental Fee</span>
                    <span className="font-mono">{formatPHP(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between rounded-xl border border-[#15803D]/25 bg-[#F0FDF4] px-3.5 py-2.5 text-sm font-bold text-[#15803D]">
                    <span>50% Deposit to Reserve</span>
                    <span className="font-mono">{formatPHP(downpayment)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={selectedSlotBooked}
                  onClick={() => setSlipOpen(true)}
                  className={`mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors ${
                    selectedSlotBooked
                      ? "cursor-not-allowed bg-[#E5E5E3] text-[#525252]"
                      : "bg-[#15803D] text-white hover:bg-[#166534]"
                  }`}
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>
                    {selectedSlotBooked
                      ? "All Slots Booked on This Date"
                      : "Get Verified Booking Slip"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Sticky Bottom Bar — mobile/tablet only */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E5E3] bg-white/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
              {formatDisplayDate(selectedDateKey)} · {activeSlot.shortLabel}
            </p>
            <p className="font-mono text-base font-bold leading-tight text-[#0D0E0D] sm:text-lg">
              {formatPHP(downpayment)}{" "}
              <span className="font-sans text-xs font-normal text-[#525252]">
                50% deposit
              </span>
            </p>
          </div>
          <button
            type="button"
            disabled={selectedSlotBooked}
            onClick={() => setSlipOpen(true)}
            className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-xs font-semibold sm:text-sm ${
              selectedSlotBooked
                ? "bg-[#E5E5E3] text-[#525252]"
                : "bg-[#15803D] text-white hover:bg-[#166534]"
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Get Verified Slip</span>
          </button>
        </div>
      </div>

      {/* Modal */}
      {slipOpen && (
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
                  Official Verified Hub
                </span>
                <h2 className="mt-1 font-display text-lg font-bold text-[#0D0E0D]">
                  {config.propertyName} — Booking Slip
                </h2>
                <p className="text-xs font-medium text-[#525252]">
                  Reference: <strong className="font-mono text-[#0D0E0D]">{refCode}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSlipOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E3] bg-white text-[#525252]"
                aria-label="Close slip"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              <div className="rounded-xl border border-[#15803D]/30 bg-[#F0FDF4] p-4">
                <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
                  <Lock className="h-3.5 w-3.5" />
                  <span>Payment Name Verification Notice</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#0D0E0D]">
                  {config.payoutAccounts.map((acc) => (
                    <li key={acc.bankLabel} className="flex items-start gap-1.5">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                      <span>
                        <strong>{acc.bankLabel}:</strong> {acc.accountName} •{" "}
                        {acc.accountMask}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="preview-guest-name"
                    className="mb-1 block text-xs font-semibold text-[#0D0E0D]"
                  >
                    Guest Full Name
                  </label>
                  <input
                    id="preview-guest-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Juan Dela Cruz"
                    className="h-11 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-xs focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="preview-guest-phone"
                    className="mb-1 block text-xs font-semibold text-[#0D0E0D]"
                  >
                    Mobile / Viber Number
                  </label>
                  <input
                    id="preview-guest-phone"
                    type="tel"
                    value={guestMobile}
                    onChange={(e) => setGuestMobile(e.target.value)}
                    placeholder="0917-XXX-XXXX"
                    className="h-11 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-xs focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                    Verified Booking Slip Text
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy(slipText, `Slip ${refCode}`)}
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
                onClick={handleSendSlip}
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
      )}
    </div>
  );
}
