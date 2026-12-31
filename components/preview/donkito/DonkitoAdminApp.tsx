"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Save,
  Star,
} from "lucide-react";
import { PinGate } from "@/components/ui/PinGate";
import { Toast } from "@/components/ui/Toast";
import {
  loadDonkitoStateSync,
  resetDonkitoState,
  saveDonkitoState,
} from "@/lib/donkitoStorage";
import { formatDisplayDate, formatPHP, toDateKey } from "@/lib/utils";
import {
  DONKITO_DEMO_PIN,
  DONKITO_FACTS,
  DONKITO_PACKAGES,
  DonkitoDateStatus,
  DonkitoPackageId,
  DonkitoState,
  buildInitialDonkitoState,
} from "./donkitoData";

type AdminTab = "calendar" | "rates" | "requests";

export function DonkitoAdminApp() {
  const [unlocked, setUnlocked] = useState(false);
  const [tab, setTab] = useState<AdminTab>("calendar");
  const [state, setState] = useState<DonkitoState>(buildInitialDonkitoState);
  const [rateDrafts, setRateDrafts] = useState<Record<DonkitoPackageId, string>>({
    day_tour: "8500",
    night_swim: "9500",
    overnight: "15500",
    intimate_event: "18000",
    full_debut: "28000",
  });
  const [extraRateDraft, setExtraRateDraft] = useState("250");
  const [calMonth, setCalMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      const loaded = loadDonkitoStateSync();
      setState(loaded);
      setRateDrafts({
        day_tour: String(loaded.rates.day_tour),
        night_swim: String(loaded.rates.night_swim),
        overnight: String(loaded.rates.overnight),
        intimate_event: String(loaded.rates.intimate_event),
        full_debut: String(loaded.rates.full_debut),
      });
      setExtraRateDraft(String(loaded.extraGuestRate));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const cycleDate = (dateKey: string) => {
    const current: DonkitoDateStatus = state.dateStatuses[dateKey] ?? "available";
    const next: DonkitoDateStatus =
      current === "available"
        ? "pending"
        : current === "pending"
          ? "booked"
          : "available";
    const updated: DonkitoState = {
      ...state,
      dateStatuses: { ...state.dateStatuses, [dateKey]: next },
    };
    setState(updated);
    saveDonkitoState(updated);
    setToast(
      `${formatDisplayDate(dateKey)} -> ${
        next === "available" ? "Open" : next === "pending" ? "Pending Hold" : "Booked"
      } ✓`
    );
  };

  const handleSaveRates = () => {
    const nextRates: Record<DonkitoPackageId, number> = { ...state.rates };
    for (const pkg of DONKITO_PACKAGES) {
      const parsed = Number(rateDrafts[pkg.id]);
      nextRates[pkg.id] =
        Number.isFinite(parsed) && parsed > 0 ? Math.min(250000, parsed) : pkg.defaultRate;
    }
    const extraParsed = Number(extraRateDraft);
    const nextExtra =
      Number.isFinite(extraParsed) && extraParsed >= 0
        ? Math.min(10000, extraParsed)
        : 250;

    const updated: DonkitoState = {
      ...state,
      rates: nextRates,
      extraGuestRate: nextExtra,
    };
    setState(updated);
    saveDonkitoState(updated);
    setToast("Saved & Published Live ✓");
  };

  const handleReset = () => {
    const initial = resetDonkitoState();
    setState(initial);
    setRateDrafts({
      day_tour: String(initial.rates.day_tour),
      night_swim: String(initial.rates.night_swim),
      overnight: String(initial.rates.overnight),
      intimate_event: String(initial.rates.intimate_event),
      full_debut: String(initial.rates.full_debut),
    });
    setExtraRateDraft(String(initial.extraGuestRate));
    setToast("Sample preview data reset ✓");
  };

  const calendarDays = useMemo(() => {
    const year = calMonth.getFullYear();
    const month = calMonth.getMonth();
    const firstDayIdx = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: { key: string | null; day: number | null; status: DonkitoDateStatus }[] = [];
    for (let i = 0; i < firstDayIdx; i += 1) {
      cells.push({ key: null, day: null, status: "available" });
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      const key = toDateKey(year, month, d);
      cells.push({ key, day: d, status: state.dateStatuses[key] ?? "available" });
    }
    return cells;
  }, [calMonth, state.dateStatuses]);

  return (
    <div className="min-h-screen bg-[#F9F9F8] text-[#0D0E0D]">
      <Toast message={toast} onClose={() => setToast(null)} />

      {/* Dark #0D0E0D Owner Admin Header (matches Screen 4 right phone) */}
      <header className="sticky top-0 z-30 bg-[#0D0E0D] text-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold sm:text-base">
              Donkito Resort · Owner Admin
            </p>
            <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#4ADE80]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
              Live Sync · Preview Mode
            </p>
          </div>
          <Link
            href="/preview/donkito-resort"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/10 px-4 text-xs font-semibold text-white hover:bg-white/20"
          >
            <span>View Preview</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        {unlocked && (
          <div className="mx-auto flex max-w-5xl border-t border-white/10 px-4 sm:px-6">
            {(
              [
                { id: "calendar", label: "Calendar" },
                { id: "rates", label: "Rates" },
                { id: "requests", label: "Booking Requests" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`min-h-[44px] border-b-2 px-4 text-xs font-semibold transition-colors ${
                  tab === item.id
                    ? "border-[#4ADE80] text-white"
                    : "border-transparent text-white/60 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {!unlocked ? (
        <PinGate
          title="Donkito Resort Owner Panel"
          subtitle="Manage calendar availability, sample package rates, and booking requests. Changes reflect immediately on /preview/donkito-resort."
          expectedPin={DONKITO_DEMO_PIN}
          role="staff"
          onUnlock={() => setUnlocked(true)}
        />
      ) : (
        <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#525252]">
              Placeholder preview gallery ready for 1-click swap with Donkito Resort&apos;s raw photos &amp; Reels.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#E5E5E3] bg-white px-4 text-xs font-semibold text-[#0D0E0D] hover:border-[#0D0E0D]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Sample Data
            </button>
          </div>

          {/* TAB 1: CALENDAR */}
          {tab === "calendar" && (
            <section className="rounded-2xl border border-[#E5E5E3] bg-white p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <h1 className="font-display text-lg font-bold text-[#0D0E0D]">
                    {calMonth.toLocaleDateString("en-PH", {
                      month: "long",
                      year: "numeric",
                    })}
                  </h1>
                  <p className="text-xs text-[#525252]">
                    Tap any date to cycle: Open (green) → Pending Hold (amber) → Booked (red)
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setCalMonth(
                        (m) => new Date(m.getFullYear(), m.getMonth() - 1, 1)
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E3]"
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
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E3]"
                    aria-label="Next month"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1.5 text-center font-mono text-[10px] font-semibold uppercase text-[#737373]">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <span key={d} className="py-1">{d}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {calendarDays.map((cell, idx) => {
                  if (!cell.key || cell.day === null) return <div key={`e-${idx}`} />;
                  const styles =
                    cell.status === "booked"
                      ? "border-[#DC2626] bg-[#DC2626] text-white"
                      : cell.status === "pending"
                        ? "border-[#D97706] bg-[#D97706] text-white"
                        : "border-[#15803D]/30 bg-[#F0FDF4] text-[#15803D]";
                  return (
                    <button
                      key={cell.key}
                      type="button"
                      onClick={() => cycleDate(cell.key!)}
                      className={`flex min-h-[52px] flex-col items-center justify-center rounded-xl border font-mono text-xs font-bold tabular-nums transition-all duration-150 ease-editorial active:scale-[0.96] ${styles}`}
                    >
                      <span>{cell.day}</span>
                      <span className="text-[9px] font-semibold uppercase opacity-90">
                        {cell.status === "available"
                          ? "Open"
                          : cell.status === "pending"
                            ? "Hold"
                            : "Booked"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* TAB 2: QUICK RATE EDITOR */}
          {tab === "rates" && (
            <section className="rounded-2xl border border-[#E5E5E3] bg-white p-5 sm:p-6">
              <h1 className="font-display text-lg font-bold text-[#0D0E0D]">
                Quick Rate Editor
              </h1>
              <p className="mt-0.5 text-xs text-[#525252]">
                Edit any package rate below and tap Save &amp; Publish Live to update the guest preview immediately.
              </p>

              <div className="mt-5 space-y-3">
                {DONKITO_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-[#0D0E0D]">
                        {pkg.label}
                      </p>
                      <p className="text-xs text-[#525252]">
                        {pkg.duration} · Base {pkg.basePax} pax
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-bold text-[#525252]">₱</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={rateDrafts[pkg.id]}
                        onChange={(e) => {
                          const raw = e.target.value.replace(/[^\d]/g, "");
                          setRateDrafts((prev) => ({ ...prev, [pkg.id]: raw }));
                        }}
                        className="h-11 w-32 rounded-xl border border-[#E5E5E3] bg-white px-3 font-mono text-base font-bold tabular-nums text-[#0D0E0D] focus:border-[#0D0E0D] focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>
                ))}

                <div className="flex flex-col justify-between gap-2 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-display text-sm font-bold text-[#0D0E0D]">
                      Extra Guest Rate (per head)
                    </p>
                    <p className="text-xs text-[#525252]">
                      Applied automatically beyond base package capacity.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs font-bold text-[#525252]">₱</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={extraRateDraft}
                      onChange={(e) => {
                        setExtraRateDraft(e.target.value.replace(/[^\d]/g, ""));
                      }}
                      className="h-11 w-32 rounded-xl border border-[#E5E5E3] bg-white px-3 font-mono text-base font-bold tabular-nums text-[#0D0E0D] focus:border-[#0D0E0D] focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSaveRates}
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#166534] active:scale-[0.98]"
              >
                <Save className="h-4 w-4" />
                <span>Save &amp; Publish Live</span>
              </button>
            </section>
          )}

          {/* TAB 3: BOOKING REQUESTS */}
          {tab === "requests" && (
            <section className="space-y-3">
              {state.requests.map((req) => (
                <div
                  key={req.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E5E3] bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-bold text-[#0D0E0D]">
                        {req.guestName}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                          req.status === "confirmed"
                            ? "bg-[#F0FDF4] text-[#15803D]"
                            : req.status === "pending"
                              ? "bg-[#FFFBEB] text-[#92400E]"
                              : "bg-[#F9F9F8] text-[#525252]"
                        }`}
                      >
                        {req.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#525252]">
                      {req.packageLabel} · {formatDisplayDate(req.dateKey)} · {req.pax} pax
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-bold tabular-nums text-[#0D0E0D]">
                      Est. {formatPHP(req.estimate)} · {req.phone}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <a
                      href={DONKITO_FACTS.googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        setToast(`Opening Review & Rebook link for ${req.guestName}`)
                      }
                      className="inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#15803D] px-4 text-xs font-semibold text-white hover:bg-[#166534]"
                    >
                      <Star className="h-3.5 w-3.5" />
                      <span>Send Review &amp; Rebook Link</span>
                    </a>
                    <a
                      href={DONKITO_FACTS.viberUrl}
                      className="inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#0D0E0D] bg-white px-4 text-xs font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Viber</span>
                    </a>
                  </div>
                </div>
              ))}
            </section>
          )}
        </main>
      )}
    </div>
  );
}
