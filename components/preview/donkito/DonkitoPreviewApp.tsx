"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  LocateFixed,
  Lock,
  MapPin,
  Minus,
  Navigation,
  Phone,
  Plus,
  ShieldCheck,
  Star,
  TrainFront,
} from "lucide-react";
import { DemoLang, LangToggle } from "@/components/ui/LangToggle";
import { Toast } from "@/components/ui/Toast";
import {
  GeoPoint,
  buildGoogleMapsDirectionsUrl,
  buildWazeNavigateUrl,
  formatDistanceSummary,
  requestUserLocation,
} from "@/lib/geo";
import { loadDonkitoStateSync } from "@/lib/donkitoStorage";
import { copyToClipboard, formatDisplayDate, formatPHP, toDateKey } from "@/lib/utils";
import {
  DEFAULT_ORIGIN_CITY_ID,
  PH_CITIES,
  getPhCityById,
} from "@/src/data/phCities";
import {
  DONKITO_ADDONS,
  DONKITO_CELEBRATIONS,
  DONKITO_FACTS,
  DONKITO_PACKAGES,
  DONKITO_SPACES,
  DonkitoDateStatus,
  DonkitoMode,
  DonkitoPackageId,
  DonkitoState,
  buildInitialDonkitoState,
} from "./donkitoData";

const COPY = {
  en: {
    draftBanner:
      "Custom Preview Built for Donkito Resort · Sample Rates Editable in /admin",
    draftSub: "Unlisted draft · Auto-expires in 7 days",
    eyebrow: "01 // Exclusive Resort Escape — Lipa City, Batangas",
    heroTitle: "Private Pool & Glass Hall Escapes in Lipa.",
    heroSub:
      "Exclusive night swimming, new bunk-bed stays, and a chandelier-lit glass pavilion for debuts, milestones, and family reunions.",
    ctaPrimary: "Estimate & Book",
    ctaAdmin: "Open Owner /admin (PIN: 1234)",
    modeStay: "Private Resort & Stay",
    modeEvents: "Events & Glass Hall",
    selectDate: "Select Date",
    selectPkg: "Select Package & Duration",
    guestLabel: "Guest Count",
    addonsTitle: "Optional Add-Ons (Zero-Surprise Fees)",
    summaryTitle: "Estimate Summary",
    totalLabel: "Estimated Total",
    sendViber: "Send Booking via Viber",
    copyMsg: "Copy Message",
    routeEyebrow: "04.1 / Route Guide — How to Get Here",
    lockEyebrow: "04.2 / Direct Reservation Security",
    lockTitle: "Official Channels Lock",
    celeTitle: "Celebrations Hosted Here",
  },
  tl: {
    draftBanner:
      "Custom Preview Para sa Donkito Resort · Sample Rates Editable sa /admin",
    draftSub: "Unlisted draft · Auto-expires in 7 days",
    eyebrow: "01 // Exclusive Resort Escape — Lipa City, Batangas",
    heroTitle: "Private Pool & Glass Hall Escapes in Lipa.",
    heroSub:
      "Exclusive night swimming, bagong bunk-bed rooms, at chandelier-lit glass pavilion para sa debut, birthday, at family reunion.",
    ctaPrimary: "Mag-Estimate & Book",
    ctaAdmin: "Owner /admin (PIN: 1234)",
    modeStay: "Private Resort & Stay",
    modeEvents: "Events & Glass Hall",
    selectDate: "Pili ng Petsa",
    selectPkg: "Pili ng Package at Oras",
    guestLabel: "Bilang ng Guests",
    addonsTitle: "Optional Add-Ons (Walang Hidden Fees)",
    summaryTitle: "Estimate Summary",
    totalLabel: "Kabuuang Estimate",
    sendViber: "I-send sa Viber",
    copyMsg: "Kopyahin ang Message",
    routeEyebrow: "04.1 / Route Guide — Paano Pumunta",
    lockEyebrow: "04.2 / Direct Reservation Security",
    lockTitle: "Official Channels Lock",
    celeTitle: "Celebrations Hosted Here",
  },
} as const;

export function DonkitoPreviewApp() {
  const [lang, setLang] = useState<DemoLang>("en");
  const t = COPY[lang];

  const [state, setState] = useState<DonkitoState>(buildInitialDonkitoState);
  const [mode, setMode] = useState<DonkitoMode>("stay");
  const [selectedPkgId, setSelectedPkgId] = useState<DonkitoPackageId>("overnight");

  const today = useMemo(() => new Date(), []);
  const [calMonth, setCalMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDateKey, setSelectedDateKey] = useState(() => {
    const dt = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3);
    return toDateKey(dt.getFullYear(), dt.getMonth(), dt.getDate());
  });

  // Safe numeric input allowing temporary "" during backspacing (never traps at 0 or NaN)
  const [paxInput, setPaxInput] = useState("20");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([
    "videoke",
    "kitchen",
    "parking",
  ]);
  const [extensionHours, setExtensionHours] = useState(1);

  // Location / Travel tabs
  const [travelTab, setTravelTab] = useState<"car" | "commute">("car");
  const [originCityId, setOriginCityId] = useState(DEFAULT_ORIGIN_CITY_ID);
  const [gpsPoint, setGpsPoint] = useState<GeoPoint | null>(null);
  const [locating, setLocating] = useState(false);
  const [locNote, setLocNote] = useState<string | null>(null);

  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) setState(loadDonkitoStateSync());
    });
    const onStorage = () => setState(loadDonkitoStateSync());
    window.addEventListener("storage", onStorage);
    return () => {
      cancelled = true;
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const visiblePackages = useMemo(
    () => DONKITO_PACKAGES.filter((p) => p.mode === mode),
    [mode]
  );

  const activePkg =
    DONKITO_PACKAGES.find((p) => p.id === selectedPkgId) ?? visiblePackages[0];

  const handleModeSwitch = (nextMode: DonkitoMode) => {
    setMode(nextMode);
    const defaultPkg = nextMode === "stay" ? "overnight" : "intimate_event";
    setSelectedPkgId(defaultPkg);
    const def = DONKITO_PACKAGES.find((p) => p.id === defaultPkg);
    if (def) setPaxInput(String(def.basePax));
  };

  const handleSelectPackage = (pkgId: DonkitoPackageId) => {
    setSelectedPkgId(pkgId);
    const def = DONKITO_PACKAGES.find((p) => p.id === pkgId);
    if (def) setPaxInput(String(def.basePax));
  };

  const parsedPax = paxInput === "" ? activePkg.basePax : Number(paxInput);
  const safePax = Number.isFinite(parsedPax)
    ? Math.max(1, Math.min(activePkg.maxPax, parsedPax))
    : activePkg.basePax;

  const extraGuests = Math.max(0, safePax - activePkg.basePax);
  const extraGuestFee = extraGuests * state.extraGuestRate;
  const baseRate = state.rates[activePkg.id] ?? activePkg.defaultRate;

  const addOnTotal = selectedAddOns.reduce((sum, id) => {
    const def = DONKITO_ADDONS.find((a) => a.id === id);
    if (!def) return sum;
    if (id === "extension") return sum + def.price * extensionHours;
    return sum + def.price;
  }, 0);

  const grandTotal = baseRate + extraGuestFee + addOnTotal;
  const perHead = Math.round(grandTotal / Math.max(1, safePax));

  const toggleAddOn = (id: string) => {
    if (id === "parking") return; // always included ₱0
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Monthly calendar cells
  const calendarDays = useMemo(() => {
    const year = calMonth.getFullYear();
    const month = calMonth.getMonth();
    const firstDayIdx = new Date(year, month, 1).getDay(); // 0=Sun
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: { key: string | null; day: number | null; status: DonkitoDateStatus }[] = [];

    for (let i = 0; i < firstDayIdx; i += 1) {
      cells.push({ key: null, day: null, status: "available" });
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      const key = toDateKey(year, month, d);
      cells.push({
        key,
        day: d,
        status: state.dateStatuses[key] ?? "available",
      });
    }
    return cells;
  }, [calMonth, state.dateStatuses]);

  const activeOrigin = useMemo(() => {
    if (gpsPoint) return { point: gpsPoint, label: "your location" };
    const c = getPhCityById(originCityId);
    return { point: { lat: c.lat, lng: c.lng, label: c.name }, label: c.name };
  }, [gpsPoint, originCityId]);

  const distanceInfo = useMemo(
    () =>
      formatDistanceSummary(
        activeOrigin.point,
        DONKITO_FACTS.coords,
        activeOrigin.label
      ),
    [activeOrigin]
  );

  const mapsUrl = buildGoogleMapsDirectionsUrl(
    DONKITO_FACTS.coords,
    activeOrigin.point
  );
  const wazeUrl = buildWazeNavigateUrl(DONKITO_FACTS.coords);

  const handleUseLocation = async () => {
    if (locating) return;
    setLocating(true);
    setLocNote(null);
    try {
      const pt = await requestUserLocation();
      setGpsPoint(pt);
      setLocNote("Distance calculated from your current GPS location.");
    } catch (err) {
      setLocNote(
        err instanceof Error
          ? err.message
          : "Location unavailable — select your city below."
      );
    } finally {
      setLocating(false);
    }
  };

  const selectedAddOnNames = DONKITO_ADDONS.filter(
    (a) => selectedAddOns.includes(a.id) && a.price > 0
  ).map((a) =>
    a.id === "extension" ? `${a.label} (${extensionHours} hr)` : a.label
  );

  const viberBrief = `Hi Donkito Resort! Checking availability for ${formatDisplayDate(
    selectedDateKey
  )}.
Package: ${activePkg.label} (${activePkg.duration})
Guests: ${safePax} pax${
    extraGuests > 0 ? ` (${extraGuests} extra @ ${formatPHP(state.extraGuestRate)}/head)` : ""
  }${
    selectedAddOnNames.length > 0
      ? `\nAdd-Ons: ${selectedAddOnNames.join(", ")}`
      : ""
  }
Est. Total: ${formatPHP(grandTotal)} (${formatPHP(perHead)}/head)
(Sent from Donkito Resort Official Preview Hub)`;

  const handleCopyBrief = async () => {
    const ok = await copyToClipboard(viberBrief);
    if (ok) {
      setCopied(true);
      setToast("Inquiry message copied ✓");
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const selectedDateStatus = state.dateStatuses[selectedDateKey] ?? "available";

  return (
    <div className="min-h-screen bg-white pb-28 text-[#0D0E0D] lg:pb-0">
      <Toast message={toast} onClose={() => setToast(null)} />

      {/* Top 7-Day Private Draft Preview Banner */}
      <div className="bg-[#0D0E0D] px-4 py-2.5 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#4ADE80]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
              {t.draftBanner}
            </span>
            <span className="text-white/60">{t.draftSub}</span>
          </div>
          <div className="flex items-center gap-3">
            <LangToggle value={lang} onChange={setLang} />
            <Link
              href="/preview/donkito-resort/admin"
              className="whitespace-nowrap font-mono text-[10px] font-semibold text-white/90 underline underline-offset-2 hover:text-[#4ADE80]"
            >
              {t.ctaAdmin}
            </Link>
          </div>
        </div>
      </div>

      {/* Clean Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[#E5E5E3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="truncate font-display text-base font-extrabold tracking-tight text-[#0D0E0D] sm:text-lg">
              {DONKITO_FACTS.name}
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-2.5 py-0.5 text-[10px] font-semibold text-[#15803D] sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
              Verified · Lipa City
            </span>
          </div>

          <nav className="hidden items-center gap-5 text-xs font-medium text-[#525252] md:flex">
            <a href="#spaces" className="hover:text-[#0D0E0D]">Spaces</a>
            <a href="#estimator" className="hover:text-[#0D0E0D]">Rates &amp; Packages</a>
            <a href="#access" className="hover:text-[#0D0E0D]">How to Get Here</a>
            <a href="#celebrations" className="hover:text-[#0D0E0D]">Events Hall</a>
          </nav>

          <a
            href="#channels-lock"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-3.5 text-xs font-semibold text-[#0D0E0D] hover:border-[#0D0E0D]"
          >
            <Lock className="h-3.5 w-3.5 text-[#15803D]" />
            <span className="hidden sm:inline">Official Channels Lock</span>
            <span className="sm:hidden">Verified</span>
          </a>
        </div>
      </header>

      <main>
        {/* SCREEN 1 — Hero & 4-Space Architectural Gallery */}
        <section id="spaces" className="border-b border-[#E5E5E3] bg-white">
          <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-12 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252]">
                  {t.eyebrow}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-3 py-1 font-mono text-[10px] font-bold text-[#15803D]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified · Lipa City
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-3 py-1 font-mono text-[10px] font-semibold text-[#0D0E0D]">
                    <Star className="h-3 w-3 fill-[#0D0E0D] text-[#0D0E0D]" />
                    {DONKITO_FACTS.googleMapsRating}
                  </span>
                </div>

                <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0D0E0D] sm:text-5xl">
                  {t.heroTitle}
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#525252] sm:text-base">
                  {t.heroSub}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#estimator"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0D0E0D] px-7 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#1F201F] active:scale-[0.98]"
                  >
                    <span>{t.ctaPrimary}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={DONKITO_FACTS.viberUrl}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-7 text-xs font-semibold text-[#0D0E0D] transition-all duration-150 ease-editorial hover:bg-[#F9F9F8] active:scale-[0.98]"
                  >
                    <Phone className="h-4 w-4 text-[#15803D]" />
                    <span>Viber: {DONKITO_FACTS.phoneDisplay}</span>
                  </a>
                </div>

                <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#525252]">
                  {DONKITO_FACTS.address}
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8]">
                  <img
                    src="/assets/donkito-hero-pool.jpg"
                    alt="Donkito Resort LED night pool, circular jacuzzi and glass pavilion"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-3 right-3 rounded-lg bg-[#0D0E0D]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                    01 // Main Pool &amp; Glass Pavilion at Dusk
                  </span>
                </div>
              </div>
            </div>

            {/* Capacity Strip */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-y border-[#E5E5E3] py-3.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D0E0D]">
              <span>20 Overnight Capacity</span>
              <span className="hidden text-[#A3A3A3] sm:inline">•</span>
              <span>100 Seated Events</span>
              <span className="hidden text-[#A3A3A3] sm:inline">•</span>
              <span>Free On-Site Parking</span>
              <span className="hidden text-[#A3A3A3] sm:inline">•</span>
              <span>Lalamunan St., Lipa</span>
            </div>

            {/* 4-Space Architectural Gallery */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DONKITO_SPACES.map((space) => (
                <article
                  key={space.id}
                  className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E5E5E3] bg-white">
                    <img
                      src={space.image}
                      alt={space.alt}
                      className="h-full w-full object-cover transition-transform duration-500 ease-editorial hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex-1 p-4">
                    <h2 className="font-display text-sm font-bold leading-snug text-[#0D0E0D]">
                      <span className="font-mono text-xs text-[#15803D]">{space.num} / </span>
                      {space.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#525252]">
                      {space.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-3 text-center font-mono text-[10px] text-[#737373]">
              Architectural concept photos are swap-ready placeholders for Donkito Resort&apos;s raw gallery &amp; Reels.
            </p>
          </div>
        </section>

        {/* SCREEN 2 — Dual-Mode Interactive Booking & Event Estimator */}
        <section
          id="estimator"
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-[#F9F9F8] py-12 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#15803D]">
                  Estimator // Booking &amp; Event Estimator
                </p>
                <h2 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.02em] text-[#0D0E0D] sm:text-3xl">
                  Booking &amp; Event Estimator
                </h2>
                <p className="mt-1 text-sm text-[#525252]">
                  Sample rates customizable live inside{" "}
                  <Link href="/preview/donkito-resort/admin" className="font-semibold text-[#0D0E0D] underline">
                    /admin
                  </Link>
                  . Exclusive private booking · {DONKITO_FACTS.shortLocation}.
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#525252]">
                Exclusive Private Booking · Lipa City, Batangas
              </span>
            </div>

            {/* Mode Toggle */}
            <div className="mt-6 grid max-w-2xl grid-cols-2 rounded-full border border-[#E5E5E3] bg-white p-1">
              <button
                type="button"
                onClick={() => handleModeSwitch("stay")}
                className={`min-h-[44px] rounded-full px-3 text-xs font-semibold transition-all duration-150 ease-editorial ${
                  mode === "stay"
                    ? "bg-[#0D0E0D] text-white"
                    : "text-[#525252] hover:text-[#0D0E0D]"
                }`}
              >
                {t.modeStay}
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch("events")}
                className={`min-h-[44px] rounded-full px-3 text-xs font-semibold transition-all duration-150 ease-editorial ${
                  mode === "events"
                    ? "bg-[#0D0E0D] text-white"
                    : "text-[#525252] hover:text-[#0D0E0D]"
                }`}
              >
                {t.modeEvents}
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Controls */}
              <div className="space-y-5 lg:col-span-7">
                {/* Monthly Date Calendar */}
                <div className="rounded-2xl border border-[#E5E5E3] bg-white p-4 sm:p-5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#15803D]" />
                      <h3 className="font-display text-sm font-bold text-[#0D0E0D]">
                        {t.selectDate} —{" "}
                        {calMonth.toLocaleDateString("en-PH", {
                          month: "long",
                          year: "numeric",
                        })}
                      </h3>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setCalMonth(
                            (m) => new Date(m.getFullYear(), m.getMonth() - 1, 1)
                          )
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E3] hover:border-[#0D0E0D]"
                        aria-label="Previous month"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCalMonth(
                            (m) => new Date(m.getFullYear(), m.getMonth() + 1, 1)
                          )
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E3] hover:border-[#0D0E0D]"
                        aria-label="Next month"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] font-semibold uppercase text-[#737373]">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                      <span key={d} className="py-1">{d}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1.5">
                    {calendarDays.map((cell, idx) => {
                      if (!cell.key || cell.day === null) {
                        return <div key={`empty-${idx}`} />;
                      }
                      const isSelected = cell.key === selectedDateKey;
                      const isBooked = cell.status === "booked";
                      const isPending = cell.status === "pending";
                      return (
                        <button
                          key={cell.key}
                          type="button"
                          disabled={isBooked}
                          onClick={() => setSelectedDateKey(cell.key!)}
                          className={`flex min-h-[44px] flex-col items-center justify-center rounded-xl border font-mono text-xs font-semibold tabular-nums transition-all duration-150 ease-editorial ${
                            isBooked
                              ? "cursor-not-allowed border-[#E5E5E3] bg-[#F9F9F8] text-[#A3A3A3] line-through"
                              : isSelected
                                ? "border-[#0D0E0D] bg-[#0D0E0D] text-white"
                                : isPending
                                  ? "border-[#D97706]/40 bg-[#FFFBEB] text-[#92400E] hover:border-[#D97706]"
                                  : "border-[#E5E5E3] bg-white text-[#0D0E0D] hover:border-[#15803D]"
                          }`}
                        >
                          <span>{cell.day}</span>
                          {!isSelected && (
                            <span
                              className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                                isBooked
                                  ? "bg-[#DC2626]"
                                  : isPending
                                    ? "bg-[#D97706]"
                                    : "bg-[#15803D]"
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-4 border-t border-[#E5E5E3] pt-3 text-[11px] text-[#525252]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#15803D]" /> Open
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#D97706]" /> Pending Hold
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#DC2626]" /> Booked
                    </span>
                  </div>
                </div>

                {/* Package Selector */}
                <div className="space-y-2.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#525252]">
                    {t.selectPkg}
                  </p>
                  {visiblePackages.map((pkg) => {
                    const active = pkg.id === activePkg.id;
                    const price = state.rates[pkg.id] ?? pkg.defaultRate;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => handleSelectPackage(pkg.id)}
                        className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-150 ease-editorial active:scale-[0.99] ${
                          active
                            ? "border-[#0D0E0D] bg-white ring-1 ring-[#0D0E0D]"
                            : "border-[#E5E5E3] bg-white hover:border-[#0D0E0D]"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="font-display text-sm font-bold text-[#0D0E0D]">
                              {pkg.label}
                            </span>
                            <span className="font-mono text-sm font-bold tabular-nums text-[#15803D]">
                              {formatPHP(price)}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#525252]">
                            {pkg.duration} · Base up to {pkg.basePax} pax
                          </p>
                        </div>
                        {active && (
                          <span className="shrink-0 rounded-full bg-[#0D0E0D] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-white">
                            Selected
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Safe Numeric Guest Count */}
                <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E5E5E3] bg-white p-4 sm:flex-row sm:items-center">
                  <div>
                    <label
                      htmlFor="donkito-pax"
                      className="font-display text-sm font-bold text-[#0D0E0D]"
                    >
                      {t.guestLabel}
                    </label>
                    <p className="text-xs text-[#525252]">
                      Base includes up to {activePkg.basePax} pax · Max{" "}
                      {activePkg.maxPax} (+{formatPHP(state.extraGuestRate)}/head)
                    </p>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() =>
                        setPaxInput(String(Math.max(1, safePax - 1)))
                      }
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] hover:border-[#0D0E0D]"
                      aria-label="Decrease guests"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <input
                      id="donkito-pax"
                      type="text"
                      inputMode="numeric"
                      value={paxInput}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/[^\d]/g, "");
                        setPaxInput(raw);
                      }}
                      onBlur={() => {
                        if (paxInput === "") {
                          setPaxInput(String(activePkg.basePax));
                          return;
                        }
                        const clamped = Math.max(
                          1,
                          Math.min(activePkg.maxPax, Number(paxInput) || activePkg.basePax)
                        );
                        setPaxInput(String(clamped));
                      }}
                      className="h-11 w-16 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] text-center font-mono text-base font-bold tabular-nums text-[#0D0E0D] focus:border-[#0D0E0D] focus:bg-white focus:outline-none sm:text-sm"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPaxInput(String(Math.min(activePkg.maxPax, safePax + 1)))
                      }
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] hover:border-[#0D0E0D]"
                      aria-label="Increase guests"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Itemized Optional Add-Ons */}
                <div>
                  <p className="mb-2.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#525252]">
                    {t.addonsTitle}
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {DONKITO_ADDONS.map((addon) => {
                      const active = selectedAddOns.includes(addon.id);
                      const isFree = addon.price === 0;
                      return (
                        <div
                          key={addon.id}
                          className={`rounded-xl border p-3.5 transition-colors ${
                            active
                              ? "border-[#15803D]/35 bg-[#F0FDF4]/50"
                              : "border-[#E5E5E3] bg-white"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => toggleAddOn(addon.id)}
                            className="flex min-h-[40px] w-full items-center justify-between gap-2 text-left"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#0D0E0D]">
                                {addon.label}
                              </p>
                              <p className="font-mono text-[11px] font-semibold tabular-nums text-[#15803D]">
                                {addon.unitLabel}
                              </p>
                            </div>
                            <span
                              className={`flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                                active ? "bg-[#15803D]" : "bg-[#E5E5E3]"
                              } ${isFree ? "opacity-90" : ""}`}
                            >
                              <span
                                className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                                  active ? "translate-x-5" : "translate-x-0"
                                }`}
                              />
                            </span>
                          </button>

                          {addon.id === "extension" && active && (
                            <div className="mt-2 flex items-center justify-between border-t border-[#15803D]/20 pt-2 text-[11px]">
                              <span className="text-[#525252]">Extension hours:</span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExtensionHours((h) => Math.max(1, h - 1))
                                  }
                                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E5E3] bg-white font-bold"
                                >
                                  -
                                </button>
                                <span className="w-5 text-center font-mono font-bold tabular-nums">
                                  {extensionHours}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExtensionHours((h) => Math.min(6, h + 1))
                                  }
                                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E5E3] bg-white font-bold"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Sticky Estimate Summary Card */}
              <div className="lg:col-span-5">
                <div className="sticky top-24 rounded-2xl border border-[#0D0E0D] bg-white p-5 sm:p-6">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#15803D]">
                    {t.summaryTitle}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0D0E0D]">
                    Donkito Resort — Exclusive Booking
                  </h3>
                  <p className="mt-0.5 text-xs text-[#525252]">
                    {formatDisplayDate(selectedDateKey)} · {safePax} Guests
                    {selectedDateStatus === "pending" && " · Currently Pending Hold"}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-[#E5E5E3] pt-4 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#525252]">{activePkg.label}</span>
                      <span className="font-mono font-semibold tabular-nums text-[#0D0E0D]">
                        {formatPHP(baseRate)}
                      </span>
                    </div>
                    {extraGuests > 0 && (
                      <div className="flex justify-between gap-2">
                        <span className="text-[#525252]">
                          Extra Guests ({extraGuests} × {formatPHP(state.extraGuestRate)})
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-[#0D0E0D]">
                          {formatPHP(extraGuestFee)}
                        </span>
                      </div>
                    )}
                    {DONKITO_ADDONS.filter((a) => selectedAddOns.includes(a.id)).map(
                      (a) => (
                        <div key={a.id} className="flex justify-between gap-2">
                          <span className="text-[#525252]">
                            {a.label}
                            {a.id === "extension" ? ` (${extensionHours} hr)` : ""}
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-[#0D0E0D]">
                            {formatPHP(
                              a.id === "extension" ? a.price * extensionHours : a.price
                            )}
                          </span>
                        </div>
                      )
                    )}
                  </div>

                  <div className="mt-4 border-t border-[#E5E5E3] pt-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                      {t.totalLabel}
                    </p>
                    <p className="mt-0.5 font-mono text-3xl font-extrabold tabular-nums text-[#0D0E0D]">
                      {formatPHP(grandTotal)}
                    </p>
                    <div className="mt-2.5 rounded-xl border border-[#15803D]/25 bg-[#F0FDF4] px-3 py-2 text-xs font-semibold text-[#15803D] tabular-nums">
                      {formatPHP(perHead)} / head for {safePax} pax
                      {mode === "stay" ? " · ₱0 Airfare" : " · Exclusive Hall + Pool"}
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                      Pre-Filled Viber Inquiry Preview
                    </p>
                    <pre className="whitespace-pre-wrap break-words rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-3 font-mono text-[11px] leading-relaxed text-[#0D0E0D]">
                      {viberBrief}
                    </pre>
                  </div>

                  <div className="mt-4 space-y-2">
                    <a
                      href={DONKITO_FACTS.viberUrl}
                      onClick={() => {
                        void copyToClipboard(viberBrief);
                        setToast("Brief copied! Opening Viber chat.");
                      }}
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0D0E0D] px-5 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#1F201F] active:scale-[0.98]"
                    >
                      <Phone className="h-4 w-4 text-[#4ADE80]" />
                      <span>{t.sendViber} →</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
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
                          <span>{t.copyMsg}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-3 text-center text-[11px] text-[#525252]">
                    Sample rates are editable in /admin. Confirm directly via verified phone before paying.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SCREEN 3 — How to Get Here + Official Channels Lock + Celebrations */}
        <section
          id="access"
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-white py-12 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* 04.1 Route Guide */}
              <div className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-5 sm:p-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#15803D]">
                  {t.routeEyebrow}
                </p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleUseLocation}
                    disabled={locating}
                    className={`inline-flex h-11 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-4 text-xs font-semibold transition-all duration-150 ease-editorial active:scale-[0.98] ${
                      gpsPoint
                        ? "border-[#15803D] bg-[#F0FDF4] text-[#15803D]"
                        : "border-[#0D0E0D] bg-[#0D0E0D] text-white hover:bg-[#1F201F]"
                    }`}
                  >
                    <LocateFixed className="h-3.5 w-3.5" />
                    <span>
                      {locating
                        ? "Locating..."
                        : gpsPoint
                          ? "Using My Location ✓"
                          : "Use My Location"}
                    </span>
                  </button>
                  <select
                    aria-label="Origin city"
                    value={originCityId}
                    onChange={(e) => {
                      setOriginCityId(e.target.value);
                      setGpsPoint(null);
                      setLocNote(null);
                    }}
                    className="h-11 flex-1 min-w-0 rounded-full border border-[#E5E5E3] bg-white px-4 text-base font-medium text-[#0D0E0D] focus:border-[#0D0E0D] focus:outline-none sm:text-xs"
                  >
                    {PH_CITIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        Origin: {c.name} ({c.province})
                      </option>
                    ))}
                  </select>
                </div>

                {locNote && (
                  <p className="mt-2 text-xs font-medium text-[#15803D]">{locNote}</p>
                )}

                <div className="mt-4 rounded-xl border border-[#E5E5E3] bg-white p-4">
                  <p className="flex items-center gap-2 font-mono text-xs font-bold tabular-nums text-[#0D0E0D]">
                    <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                    <span>{distanceInfo.text}</span>
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#525252]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                    {DONKITO_FACTS.address}
                  </p>
                </div>

                {/* By Car vs By Commute Verified 2026 Lipa Benchmarks */}
                <div className="mt-4 inline-flex rounded-full border border-[#E5E5E3] bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setTravelTab("car")}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold ${
                      travelTab === "car"
                        ? "bg-[#0D0E0D] text-white"
                        : "text-[#525252] hover:text-[#0D0E0D]"
                    }`}
                  >
                    <Car className="h-3.5 w-3.5" />
                    By Car
                  </button>
                  <button
                    type="button"
                    onClick={() => setTravelTab("commute")}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold ${
                      travelTab === "commute"
                        ? "bg-[#0D0E0D] text-white"
                        : "text-[#525252] hover:text-[#0D0E0D]"
                    }`}
                  >
                    <TrainFront className="h-3.5 w-3.5" />
                    By Commute
                  </button>
                </div>

                {travelTab === "car" ? (
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#525252]">
                    <li>
                      <strong className="text-[#0D0E0D]">SLEX + STAR Lipa Exit:</strong>{" "}
                      Autosweep RFID <strong className="font-mono text-[#0D0E0D]">₱238</strong> one-way from Alabang.
                    </li>
                    <li>
                      <strong className="text-[#0D0E0D]">Via Skyway from Buendia:</strong>{" "}
                      <strong className="font-mono text-[#0D0E0D]">₱402</strong> one-way ·{" "}
                      <strong className="font-mono text-[#0D0E0D]">₱804</strong> round-trip Autosweep.
                    </li>
                    <li>Free on-site parking available inside the resort compound.</li>
                  </ul>
                ) : (
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#525252]">
                    <li>
                      <strong className="text-[#0D0E0D]">Bus to SM City Lipa Grand Terminal:</strong>{" "}
                      <strong className="font-mono text-[#0D0E0D]">₱150–₱210</strong> JAM / DLTB (Buendia) or{" "}
                      <strong className="font-mono text-[#0D0E0D]">₱238</strong> ALPS (PITX).
                    </li>
                    <li>
                      <strong className="text-[#0D0E0D]">Local Lipa Tricycle:</strong>{" "}
                      <strong className="font-mono text-[#0D0E0D]">₱50–₱100</strong> directly to Lalamunan St., Lipa City.
                    </li>
                  </ul>
                )}

                <p className="mt-2 font-mono text-[10px] text-[#737373]">
                  Verified 2026 Lipa City travel benchmarks.
                </p>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0D0E0D] px-5 text-xs font-semibold text-white hover:bg-[#1F201F]"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Open in Google Maps</span>
                  </a>
                  <a
                    href={wazeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-5 text-xs font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
                  >
                    <span>Open in Waze</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* 04.2 Official Channels Lock */}
              <div
                id="channels-lock"
                className="scroll-mt-20 rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-5 sm:p-6"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#15803D]">
                  {t.lockEyebrow}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0D0E0D]">
                  {t.lockTitle}
                </h3>
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#15803D] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified Channels Only
                </span>

                <div className="mt-4 space-y-2.5">
                  <div className="flex flex-col justify-between gap-2 rounded-xl border border-[#E5E5E3] bg-white p-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                        Sole Verified Phone
                      </p>
                      <a
                        href={DONKITO_FACTS.telUrl}
                        className="font-mono text-base font-bold tabular-nums text-[#0D0E0D] hover:text-[#15803D] hover:underline"
                      >
                        {DONKITO_FACTS.phoneDisplay}
                      </a>
                    </div>
                    <a
                      href={DONKITO_FACTS.viberUrl}
                      className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#F0FDF4] px-4 text-xs font-semibold text-[#15803D] hover:bg-[#DCFCE7]"
                    >
                      Open Viber ✓
                    </a>
                  </div>

                  <div className="flex flex-col justify-between gap-2 rounded-xl border border-[#E5E5E3] bg-white p-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                        Official Facebook Page
                      </p>
                      <p className="font-display text-sm font-bold text-[#0D0E0D]">
                        {DONKITO_FACTS.facebookLabel}
                      </p>
                    </div>
                    <a
                      href={DONKITO_FACTS.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 shrink-0 items-center justify-center gap-1 rounded-full border border-[#0D0E0D] bg-white px-4 text-xs font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
                    >
                      <span>Visit Page</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="rounded-xl border border-[#15803D]/25 bg-[#F0FDF4] p-4">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
                      Preview Notice
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#0D0E0D]">
                      Private Preview Hub · Sample Rates Editable in /admin
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-[#E5E5E3] bg-white p-4 text-xs leading-relaxed text-[#525252]">
                  <strong className="text-[#0D0E0D]">Protect your booking:</strong>{" "}
                  Only confirm reservations through the verified phone number and official Facebook page above. Do not send deposits to unverified third-party pages or agents.
                </div>
              </div>
            </div>

            {/* Celebrations Hosted Here Strip */}
            <div id="celebrations" className="mt-12 scroll-mt-20">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#15803D]">
                05 / Private Events
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#0D0E0D]">
                {t.celeTitle}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                {DONKITO_CELEBRATIONS.map((c) => (
                  <div
                    key={c.title}
                    className="overflow-hidden rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E5E5E3]">
                      <img
                        src={c.image}
                        alt={c.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-sm font-bold text-[#0D0E0D]">
                        {c.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#525252]">{c.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#F9F9F8] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 text-xs text-[#525252] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-mono uppercase tracking-wider">
            {DONKITO_FACTS.name} · {DONKITO_FACTS.address} · {DONKITO_FACTS.phoneDisplay}
          </p>
          <Link href="/" className="font-semibold text-[#0D0E0D] hover:underline">
            Preview built by Directmark Studio →
          </Link>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Estimate Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E5E3] bg-white/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
              {safePax} Guests · {formatPHP(perHead)}/head
            </p>
            <p className="font-mono text-base font-extrabold tabular-nums text-[#0D0E0D]">
              {formatPHP(grandTotal)}
            </p>
          </div>
          <a
            href={DONKITO_FACTS.viberUrl}
            onClick={() => void copyToClipboard(viberBrief)}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#0D0E0D] px-5 text-xs font-semibold text-white"
          >
            <Phone className="h-4 w-4 text-[#4ADE80]" />
            <span>{t.sendViber}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
