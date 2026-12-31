"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Users,
} from "lucide-react";
import { DemoBanner } from "@/components/ui/DemoBanner";
import { DemoLang, LangToggle } from "@/components/ui/LangToggle";
import { Toast } from "@/components/ui/Toast";
import {
  COURT_HOURS,
  COURT_LIST,
  buildInitialCourtState,
  formatCourtHourLabel,
  isPrimeCourtHour,
} from "@/lib/mockData";
import { loadCourtStateSync } from "@/lib/storage";
import { CourtId, CourtSlotStatus, CourtState } from "@/lib/types";
import {
  buildMessengerUrl,
  buildViberChatUrl,
  copyToClipboard,
  formatDisplayDate,
  formatPHP,
  toDateKey,
} from "@/lib/utils";
import { STUDIO_CONFIG } from "@/src/config/studio";

const COPY = {
  en: {
    badge: "Official Verified Sports Hub",
    pickDate: "Step 1 · Pick Date & Court",
    pickHours: "Step 2 · Select Hourly Slots",
    dayTag: "Daytime",
    primeTag: "Prime Lights",
    open: "Open",
    pending: "On Hold",
    booked: "Booked",
    selected: "Selected",
    openPlayTitle: "Live Open-Play Queue",
    openPlaySub: "Drop in solo or with friends — no full court booking needed.",
    joinOpenPlay: "Join Open-Play Queue",
    equipTitle: "Equipment Rentals (Optional)",
    summaryEyebrow: "Step 3 · Booking Slip",
    summaryTitle: "Direct Court Summary",
    playerName: "Player / Group Name",
    playerPhone: "Mobile / Viber Number",
    noHours: "Tap one or more open hours to calculate your total.",
    sendMessenger: "Send via Messenger",
    sendViber: "Chat on Viber",
    slipHeader: "LIPA RALLY COURT CLUB — COURT BOOKING SLIP",
    spotsLeft: "spots left",
    outOfStock: "Out of stock",
    totalLabel: "Estimated Total",
    estShort: "Est. Total",
    mobileCta: "Send Booking Slip",
  },
  tl: {
    badge: "Verified Official Sports Hub",
    pickDate: "Step 1 · Pili ng Petsa at Court",
    pickHours: "Step 2 · Pili ng Oras (Hourly)",
    dayTag: "Araw",
    primeTag: "May Ilaw (Prime)",
    open: "Bakante",
    pending: "Naka-Hold",
    booked: "Booked",
    selected: "Napili",
    openPlayTitle: "Live Open-Play Queue",
    openPlaySub: "Pwede mag-solo o barkada — di kailangan mag-rent ng buong court.",
    joinOpenPlay: "Sumali sa Open-Play",
    equipTitle: "Hiram ng Gamit (Optional)",
    summaryEyebrow: "Step 3 · Booking Slip",
    summaryTitle: "Direct Court Summary",
    playerName: "Pangalan / Grupo",
    playerPhone: "Mobile / Viber Number",
    noHours: "Pindutin ang bakanteng oras para makita ang kabuuang rate.",
    sendMessenger: "I-send (Messenger)",
    sendViber: "Chat sa Viber",
    slipHeader: "LIPA RALLY COURT CLUB — KUMPIRMADONG BOOKING SLIP",
    spotsLeft: "slot na lang",
    outOfStock: "Ubos na",
    totalLabel: "Kabuuang Estimate",
    estShort: "Estimate",
    mobileCta: "I-send ang Slip",
  },
} as const;

export function CourtDemoApp() {
  const [lang, setLang] = useState<DemoLang>("en");
  const t = COPY[lang];

  const [courtState, setCourtState] = useState<CourtState>(buildInitialCourtState);
  const dateOptions = useMemo(() => {
    const base = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const dt = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      return {
        key: toDateKey(dt.getFullYear(), dt.getMonth(), dt.getDate()),
        dayName:
          i === 0
            ? lang === "tl"
              ? "Ngayon"
              : "Today"
            : dt.toLocaleDateString("en-PH", { weekday: "short" }),
        dayNum: dt.getDate(),
        month: dt.toLocaleDateString("en-PH", { month: "short" }),
      };
    });
  }, [lang]);

  const [selectedDateKey, setSelectedDateKey] = useState(
    () => dateOptions[0]?.key ?? ""
  );
  const [selectedCourtId, setSelectedCourtId] = useState<CourtId>("court-1");
  const [selectedHours, setSelectedHours] = useState<string[]>(["10:00", "11:00"]);
  const [equipQty, setEquipQty] = useState<Record<string, number>>({});
  const [openPlayPlayers, setOpenPlayPlayers] = useState(1);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) setCourtState(loadCourtStateSync());
    });
    const onStorage = () => setCourtState(loadCourtStateSync());
    window.addEventListener("storage", onStorage);
    return () => {
      cancelled = true;
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const activeCourt =
    COURT_LIST.find((c) => c.id === selectedCourtId) ?? COURT_LIST[0];
  const mapKey = `${selectedDateKey}__${selectedCourtId}`;
  const slotMap = courtState.slotStatuses[mapKey] ?? {};

  const getStatus = (hour: string): CourtSlotStatus => slotMap[hour] ?? "available";

  const toggleHour = (hour: string) => {
    const status = getStatus(hour);
    if (status === "booked") return;
    setSelectedHours((prev) =>
      prev.includes(hour)
        ? prev.filter((h) => h !== hour)
        : [...prev, hour].sort()
    );
  };

  const handleSwitchCourtOrDate = (dateKey: string, courtId: CourtId) => {
    setSelectedDateKey(dateKey);
    setSelectedCourtId(courtId);
    setSelectedHours([]);
  };

  const updateEquip = (id: string, delta: number) => {
    setEquipQty((prev) => {
      const next = Math.max(0, Math.min(8, (prev[id] ?? 0) + delta));
      return { ...prev, [id]: next };
    });
  };

  const courtSubtotal = selectedHours.reduce(
    (sum, hr) =>
      sum + (isPrimeCourtHour(hr) ? courtState.primeRate : courtState.dayRate),
    0
  );

  const equipSubtotal = courtState.equipment.reduce(
    (sum, eq) => sum + (eq.available ? (equipQty[eq.id] ?? 0) * eq.price : 0),
    0
  );

  const grandTotal = courtSubtotal + equipSubtotal;
  const spotsRemaining = Math.max(
    0,
    courtState.openPlay.cap - courtState.openPlay.filled
  );

  const formattedHours =
    selectedHours.length > 0
      ? selectedHours.map(formatCourtHourLabel).join(", ")
      : "None selected";

  const equipLines = courtState.equipment
    .filter((eq) => eq.available && (equipQty[eq.id] ?? 0) > 0)
    .map(
      (eq) =>
        `  - ${equipQty[eq.id]}x ${eq.name} (+${formatPHP(
          (equipQty[eq.id] ?? 0) * eq.price
        )})`
    )
    .join("\n");

  const slipText = `==================================
*${t.slipHeader}*
Concept Showcase · Illustrative Rates
==================================
Player: ${guestName || "[Your Name]"} (${guestPhone || "09XX-XXX-XXXX"})
Date: ${selectedDateKey ? formatDisplayDate(selectedDateKey) : "Today"}
Court: ${activeCourt.name}
Hours: ${formattedHours}
----------------------------------
Court Fee: ${formatPHP(courtSubtotal)}${
    equipLines ? `\nEquipment:\n${equipLines}` : ""
  }
----------------------------------
TOTAL ESTIMATE: ${formatPHP(grandTotal)}
==================================
Direct inquiry — staff will confirm your slot shortly.`;

  const openPlaySlip = `Hi Lipa Rally Court Club! I'd like to join the ${
    courtState.openPlay.title
  } (${courtState.openPlay.hours}) for ${openPlayPlayers} player${
    openPlayPlayers === 1 ? "" : "s"
  } (${formatPHP(
    openPlayPlayers * courtState.openPlay.feePerPlayer
  )} total). Name: ${guestName || "[Your Name]"} (${
    guestPhone || "09XX-XXX-XXXX"
  }).`;

  const handleSendCourtSlip = async () => {
    if (selectedHours.length === 0) {
      setToast(
        lang === "tl"
          ? "Pumili muna ng kahit isang bakanteng oras."
          : "Select at least one open hourly slot first."
      );
      return;
    }
    await copyToClipboard(slipText);
    setToast(
      lang === "tl"
        ? "Booking slip na-copy na! Binubuksan ang Messenger."
        : "Booking slip copied! Opening Messenger."
    );
    window.open(
      buildMessengerUrl(STUDIO_CONFIG.messengerHandle, slipText),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleJoinOpenPlay = async () => {
    if (spotsRemaining <= 0) {
      setToast("Open-Play queue is currently full.");
      return;
    }
    await copyToClipboard(openPlaySlip);
    setToast(
      lang === "tl"
        ? "Open-Play request na-copy na! Binubuksan ang Messenger."
        : "Open-Play request copied! Opening Messenger."
    );
    window.open(
      buildMessengerUrl(STUDIO_CONFIG.messengerHandle, openPlaySlip),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="min-h-screen bg-white pb-28 text-[#0D0E0D] lg:pb-12">
      <DemoBanner
        demoName="Lipa Rally Court Club"
        customerHref="/demo/court"
        adminHref="/demo/court/admin"
      />
      <Toast message={toast} onClose={() => setToast(null)} />

      {/* Editorial Hero */}
      <section className="border-b border-[#E5E5E3] bg-[#F9F9F8]">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          <div className="grid grid-cols-1 gap-2.5 overflow-hidden rounded-2xl sm:h-[360px] sm:grid-cols-12 lg:h-[400px]">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white sm:col-span-8 sm:aspect-auto sm:h-full">
              <img
                src="/assets/court-hero.jpg"
                alt="Lipa Rally Court Club covered pickleball pavilion"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white sm:col-span-4 sm:aspect-auto sm:h-full">
              <img
                src="/assets/court-paddles.jpg"
                alt="Carbon pickleball paddles and balls on court bench"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{t.badge}</span>
                </span>
                <LangToggle value={lang} onChange={setLang} />
              </div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#0D0E0D] sm:text-4xl">
                Lipa Rally Court Club
              </h1>
              <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#525252]">
                <MapPin className="h-4 w-4 text-[#15803D]" />
                Brgy. Marawoy, Lipa City, Batangas · Open Daily 6:00 AM – 10:00 PM
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 md:max-w-md md:justify-end">
              {[
                "3 Covered Courts",
                "LED Night Lights",
                "Pro Acrylic Surface",
                "Showers & Lockers",
                "Free Parking",
              ].map((chip) => (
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

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Date, Courts, Hourly Grid, Open-Play */}
          <div className="space-y-6 lg:col-span-7">
            {/* Date & Court Selector */}
            <div className="rounded-2xl border border-[#E5E5E3] bg-white p-4 sm:p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                {t.pickDate}
              </p>

              {/* 7-day pills */}
              <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
                {dateOptions.map((d) => {
                  const active = selectedDateKey === d.key;
                  return (
                    <button
                      key={d.key}
                      type="button"
                      onClick={() => handleSwitchCourtOrDate(d.key, selectedCourtId)}
                      className={`flex min-w-[70px] shrink-0 flex-col items-center rounded-xl border px-3 py-2 text-center transition-colors ${
                        active
                          ? "border-[#0D0E0D] bg-[#0D0E0D] text-white"
                          : "border-[#E5E5E3] bg-[#F9F9F8] text-[#0D0E0D] hover:border-[#0D0E0D]"
                      }`}
                    >
                      <span className="font-mono text-[10px] uppercase opacity-75">
                        {d.dayName}
                      </span>
                      <span className="font-mono text-base font-bold tabular-nums">
                        {d.dayNum}
                      </span>
                      <span className="text-[10px] opacity-75">{d.month}</span>
                    </button>
                  );
                })}
              </div>

              {/* 3 Courts */}
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {COURT_LIST.map((court) => {
                  const active = court.id === selectedCourtId;
                  return (
                    <button
                      key={court.id}
                      type="button"
                      onClick={() => handleSwitchCourtOrDate(selectedDateKey, court.id)}
                      className={`min-h-[54px] rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? "border-[#15803D] bg-[#F0FDF4]"
                          : "border-[#E5E5E3] bg-[#F9F9F8] hover:border-[#0D0E0D]"
                      }`}
                    >
                      <p className="font-display text-xs font-bold text-[#0D0E0D]">
                        {court.shortName}
                      </p>
                      <p className="text-[11px] text-[#525252]">{court.type}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hourly Slot Grid */}
            <div className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                    {t.pickHours}
                  </p>
                  <h2 className="font-display text-base font-bold text-[#0D0E0D]">
                    {activeCourt.name}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-[#525252]">
                  <span>
                    {t.dayTag}: <strong className="text-[#0D0E0D]">{formatPHP(courtState.dayRate)}/hr</strong>
                  </span>
                  <span>
                    {t.primeTag}: <strong className="text-[#0D0E0D]">{formatPHP(courtState.primeRate)}/hr</strong>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {COURT_HOURS.map((hour) => {
                  const status = getStatus(hour);
                  const isSelected = selectedHours.includes(hour);
                  const prime = isPrimeCourtHour(hour);
                  const rate = prime ? courtState.primeRate : courtState.dayRate;

                  return (
                    <button
                      key={hour}
                      type="button"
                      disabled={status === "booked"}
                      onClick={() => toggleHour(hour)}
                      className={`flex min-h-[62px] flex-col items-start justify-between rounded-xl border px-3 py-2.5 text-left transition-all ${
                        status === "booked"
                          ? "cursor-not-allowed border-[#E5E5E3] bg-white opacity-55"
                          : isSelected
                            ? "border-[#15803D] bg-[#15803D] text-white"
                            : status === "pending"
                              ? "border-[#D97706]/40 bg-[#FFFBEB] text-[#0D0E0D] hover:border-[#D97706]"
                              : "border-[#E5E5E3] bg-white text-[#0D0E0D] hover:border-[#15803D]"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        <span className="font-mono text-xs font-bold tabular-nums">
                          {formatCourtHourLabel(hour)}
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isSelected
                              ? "bg-white"
                              : status === "booked"
                                ? "bg-[#DC2626]"
                                : status === "pending"
                                  ? "bg-[#D97706]"
                                  : "bg-[#15803D]"
                          }`}
                        />
                      </div>
                      <div className="flex w-full items-baseline justify-between gap-1 text-[10px]">
                        <span className={isSelected ? "text-white/90" : "text-[#525252]"}>
                          {status === "booked"
                            ? t.booked
                            : status === "pending"
                              ? t.pending
                              : isSelected
                                ? t.selected
                                : prime
                                  ? "Prime"
                                  : t.open}
                        </span>
                        <span className="font-mono font-semibold tabular-nums">
                          {formatPHP(rate)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#E5E5E3] pt-3 text-[11px] font-medium text-[#525252]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                  {t.open}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#D97706]" />
                  {t.pending}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                  {t.booked}
                </span>
              </div>
            </div>

            {/* Live Open-Play Queue Card */}
            <div className="rounded-2xl border border-[#15803D]/30 bg-[#F0FDF4]/60 p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                    {t.openPlayTitle}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0D0E0D]">
                    {courtState.openPlay.title}
                  </h3>
                  <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-[#525252]">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                    <span>
                      {courtState.openPlay.hours} · {t.openPlaySub}
                    </span>
                  </p>
                </div>
                <div className="shrink-0 rounded-xl border border-[#15803D]/25 bg-white px-3.5 py-2 text-center">
                  <p className="font-mono text-base font-bold tabular-nums text-[#0D0E0D]">
                    {courtState.openPlay.filled} / {courtState.openPlay.cap}
                  </p>
                  <p className="font-mono text-[10px] font-semibold text-[#15803D]">
                    {spotsRemaining} {t.spotsLeft}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-lg border border-[#E5E5E3] bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenPlayPlayers((n) => Math.max(1, n - 1))}
                      className="flex h-10 w-10 items-center justify-center text-[#0D0E0D]"
                      aria-label="Decrease players"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-7 text-center font-mono text-sm font-bold tabular-nums">
                      {openPlayPlayers}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenPlayPlayers((n) =>
                          Math.min(Math.max(1, spotsRemaining), Math.min(4, n + 1))
                        )
                      }
                      className="flex h-10 w-10 items-center justify-center text-[#0D0E0D]"
                      aria-label="Increase players"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#0D0E0D] tabular-nums">
                    {formatPHP(courtState.openPlay.feePerPlayer)}/player
                  </span>
                </div>

                <button
                  type="button"
                  disabled={spotsRemaining <= 0}
                  onClick={handleJoinOpenPlay}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0D0E0D] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#1F201F] disabled:opacity-45"
                >
                  <Users className="h-4 w-4" />
                  <span>
                    {t.joinOpenPlay} ·{" "}
                    {formatPHP(openPlayPlayers * courtState.openPlay.feePerPlayer)}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Equipment + Live Booking Summary */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#E5E5E3] bg-white p-5 sm:p-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                {t.summaryEyebrow}
              </p>
              <h2 className="mt-0.5 font-display text-xl font-bold text-[#0D0E0D]">
                {t.summaryTitle}
              </h2>

              {/* Equipment Rental Add-ons */}
              <div className="mt-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0D0E0D]">
                  {t.equipTitle}
                </p>
                <div className="space-y-2">
                  {courtState.equipment.map((eq) => {
                    const qty = equipQty[eq.id] ?? 0;
                    return (
                      <div
                        key={eq.id}
                        className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 ${
                          eq.available
                            ? "border-[#E5E5E3] bg-[#F9F9F8]"
                            : "border-[#E5E5E3] bg-[#F9F9F8] opacity-60"
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold text-[#0D0E0D]">
                            {eq.name}
                          </p>
                          <p className="font-mono text-[11px] text-[#525252]">
                            {eq.available
                              ? `+${formatPHP(eq.price)} ${eq.unit}`
                              : t.outOfStock}
                          </p>
                        </div>
                        <div className="flex items-center rounded-lg border border-[#E5E5E3] bg-white">
                          <button
                            type="button"
                            disabled={!eq.available || qty === 0}
                            onClick={() => updateEquip(eq.id, -1)}
                            className="flex h-9 w-9 items-center justify-center text-[#0D0E0D] disabled:opacity-40"
                            aria-label={`Remove ${eq.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center font-mono text-xs font-bold tabular-nums">
                            {eq.available ? qty : 0}
                          </span>
                          <button
                            type="button"
                            disabled={!eq.available}
                            onClick={() => updateEquip(eq.id, 1)}
                            className="flex h-9 w-9 items-center justify-center text-[#0D0E0D] disabled:opacity-40"
                            aria-label={`Add ${eq.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Player Inputs */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="court-guest-name"
                    className="mb-1 block text-xs font-semibold text-[#0D0E0D]"
                  >
                    {t.playerName}
                  </label>
                  <input
                    id="court-guest-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Marco Reyes"
                    className="h-11 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-base text-[#0D0E0D] focus:border-[#0D0E0D] focus:bg-white focus:outline-none sm:text-xs"
                  />
                </div>
                <div>
                  <label
                    htmlFor="court-guest-phone"
                    className="mb-1 block text-xs font-semibold text-[#0D0E0D]"
                  >
                    {t.playerPhone}
                  </label>
                  <input
                    id="court-guest-phone"
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="0917-XXX-XXXX"
                    className="h-11 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-base text-[#0D0E0D] focus:border-[#0D0E0D] focus:bg-white focus:outline-none sm:text-xs"
                  />
                </div>
              </div>

              {/* Breakdown */}
              <div className="mt-5 space-y-2 border-t border-[#E5E5E3] pt-4 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-[#525252]">{activeCourt.shortName}</span>
                  <span className="font-semibold text-[#0D0E0D]">
                    {selectedHours.length} hr{selectedHours.length === 1 ? "" : "s"}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#525252]">Hours</span>
                  <span className="text-right font-mono font-semibold text-[#0D0E0D]">
                    {formattedHours}
                  </span>
                </div>
                {equipSubtotal > 0 && (
                  <div className="flex justify-between gap-2">
                    <span className="text-[#525252]">Equipment Rentals</span>
                    <span className="font-mono font-semibold tabular-nums text-[#0D0E0D]">
                      {formatPHP(equipSubtotal)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between rounded-xl border border-[#15803D]/25 bg-[#F0FDF4] px-3.5 py-2.5 text-sm font-bold text-[#15803D]">
                  <span>{t.totalLabel}</span>
                  <span className="font-mono tabular-nums">{formatPHP(grandTotal)}</span>
                </div>
              </div>

              {selectedHours.length === 0 && (
                <p className="mt-3 text-center text-[11px] text-[#525252]">
                  {t.noHours}
                </p>
              )}

              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleSendCourtSlip}
                  className="inline-flex h-12 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#15803D] px-4 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#166534] active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>{t.sendMessenger}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" />
                </button>
                <a
                  href={buildViberChatUrl(STUDIO_CONFIG.viberNumber)}
                  className="inline-flex h-12 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#0D0E0D] bg-white px-4 text-xs font-semibold text-[#0D0E0D] transition-all duration-150 ease-editorial hover:bg-[#F9F9F8] active:scale-[0.98]"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>{t.sendViber}</span>
                </a>
              </div>
              <p className="mt-3 text-center text-[11px] text-[#525252]">
                Concept showcase · Payment is confirmed directly with the court operator.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Summary Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E5E3] bg-white/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
              {activeCourt.shortName} · {selectedHours.length} hr
              {selectedHours.length === 1 ? "" : "s"}
            </p>
            <p className="font-mono text-base font-extrabold tabular-nums text-[#0D0E0D]">
              {formatPHP(grandTotal)}{" "}
              <span className="font-sans text-xs font-normal text-[#525252]">
                {t.estShort}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={handleSendCourtSlip}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#15803D] px-5 text-xs font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.mobileCta}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
