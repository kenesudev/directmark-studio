"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Database,
  ExternalLink,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { DemoBanner } from "@/components/ui/DemoBanner";
import { PinGate } from "@/components/ui/PinGate";
import { Toast } from "@/components/ui/Toast";
import { SlotCalendar } from "@/components/resort/SlotCalendar";
import {
  RESORT_DEMO_PIN,
  RESORT_SLOTS,
  buildInitialResortState,
} from "@/lib/mockData";
import {
  getDataSourceLabel,
  loadResortStateSync,
  resetResortState,
  saveResortState,
} from "@/lib/storage";
import { ResortRates, ResortSlotType, ResortState } from "@/lib/types";
import { formatDisplayDate, toDateKey } from "@/lib/utils";

export function ResortAdminApp() {
  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 3);
  const [unlocked, setUnlocked] = useState(false);
  const [resortState, setResortState] = useState<ResortState>(
    buildInitialResortState
  );
  const [viewYear, setViewYear] = useState(defaultDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(defaultDate.getMonth());
  const [selectedDateKey, setSelectedDateKey] = useState(() =>
    toDateKey(defaultDate.getFullYear(), defaultDate.getMonth(), defaultDate.getDate())
  );
  const [toast, setToast] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState("Interactive Demo Mode");

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      setResortState(loadResortStateSync());
      setDataSource(getDataSourceLabel());
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const bookedSlots = resortState.bookings[selectedDateKey] ?? [];

  const toggleSlot = (slotId: ResortSlotType) => {
    const current = resortState.bookings[selectedDateKey] ?? [];
    const exists = current.includes(slotId);
    const nextForDate = exists
      ? current.filter((s) => s !== slotId)
      : [...current, slotId];

    const updated: ResortState = {
      ...resortState,
      bookings: {
        ...resortState.bookings,
        [selectedDateKey]: nextForDate,
      },
    };
    setResortState(updated);
    saveResortState(updated);

    const slotLabel = RESORT_SLOTS.find((s) => s.id === slotId)?.label ?? slotId;
    setToast(
      `${slotLabel} on ${formatDisplayDate(selectedDateKey)} marked ${
        exists ? "Available" : "Booked"
      }.`
    );
  };

  const updateRate = (key: keyof ResortRates, raw: string) => {
    const val = Math.max(0, Number(raw) || 0);
    const updated: ResortState = {
      ...resortState,
      rates: {
        ...resortState.rates,
        [key]: val,
      },
    };
    setResortState(updated);
    saveResortState(updated);
  };

  const handleReset = () => {
    const fresh = resetResortState();
    setResortState(fresh);
    setToast("Calendar & rates reset to Casa Verde defaults.");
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

  return (
    <div className="min-h-screen bg-white pb-16">
      <DemoBanner
        demoName="Casa Verde Villa Admin"
        customerHref="/demo/resort"
        adminHref="/demo/resort/admin"
        isAdmin
      />
      <Toast message={toast} onClose={() => setToast(null)} />

      {!unlocked ? (
        <PinGate
          title="Resort Owner Admin"
          subtitle="Block Day Tour, Night Swim, 22-Hr Overnight & Cottage slots or adjust base PHP rates straight from your phone."
          expectedPin={RESORT_DEMO_PIN}
          onUnlock={() => setUnlocked(true)}
        />
      ) : (
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#E5E5E3] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
                <Database className="h-3.5 w-3.5" />
                {dataSource}
              </p>
              <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0D0E0D] sm:text-3xl">
                Slot Calendar &amp; Rate Manager
              </h1>
              <p className="mt-1 text-xs text-[#525252]">
                Changes sync instantly to the public verified hub at{" "}
                <Link href="/demo/resort" className="font-semibold text-[#0D0E0D] underline">
                  /demo/resort
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-xs font-semibold text-[#0D0E0D] hover:bg-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Defaults
              </button>
              <Link
                href="/demo/resort"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#15803D] px-4 text-xs font-semibold text-white hover:bg-[#166534]"
              >
                <span>View Live Villa</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SlotCalendar
                year={viewYear}
                monthIndex={viewMonth}
                selectedDateKey={selectedDateKey}
                bookings={resortState.bookings}
                onSelectDate={setSelectedDateKey}
                onPrevMonth={handlePrevMonth}
                onNextMonth={handleNextMonth}
                mode="admin"
              />
            </div>

            <div className="space-y-5 lg:col-span-5">
              {/* Toggle Slots for Selected Date */}
              <div className="rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
                  Selected Date Availability
                </p>
                <h2 className="mt-0.5 font-display text-lg font-bold text-[#0D0E0D]">
                  {formatDisplayDate(selectedDateKey)}
                </h2>

                <div className="mt-4 space-y-2.5">
                  {RESORT_SLOTS.map((slot) => {
                    const isBooked = bookedSlots.includes(slot.id);
                    return (
                      <div
                        key={slot.id}
                        className="flex items-center justify-between gap-3 rounded-lg border border-[#E5E5E3] bg-white p-3.5"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#0D0E0D]">
                            {slot.label}
                          </p>
                          <p className="text-[11px] text-[#525252]">
                            {slot.hours}
                          </p>
                          <span
                            className={`mt-1 inline-flex items-center gap-1 text-[11px] font-semibold ${
                              isBooked ? "text-[#0D0E0D]" : "text-[#15803D]"
                            }`}
                          >
                            {isBooked ? (
                              <XCircle className="h-3 w-3" />
                            ) : (
                              <CheckCircle2 className="h-3 w-3" />
                            )}
                            {isBooked ? "Blocked / Booked" : "Open for booking"}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleSlot(slot.id)}
                          className={`inline-flex h-10 min-w-[104px] items-center justify-center rounded-lg px-3 text-xs font-semibold transition-colors ${
                            isBooked
                              ? "border border-[#E5E5E3] bg-white text-[#0D0E0D] hover:bg-[#0D0E0D]/5"
                              : "bg-[#15803D] text-white hover:bg-[#166534]"
                          }`}
                        >
                          {isBooked ? "Booked" : "Available"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Rate Editor */}
              <div className="rounded-xl border border-[#E5E5E3] bg-white p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D0E0D]">
                  Live Base Rates (PHP)
                </p>
                <h3 className="mt-0.5 font-display text-base font-bold text-[#0D0E0D]">
                  Update Slot &amp; Extra Pax Pricing
                </h3>

                <div className="mt-4 space-y-3">
                  {RESORT_SLOTS.map((slot) => (
                    <div
                      key={slot.id}
                      className="flex items-center justify-between gap-3"
                    >
                      <label
                        htmlFor={`rate-${slot.id}`}
                        className="text-xs font-semibold text-[#0D0E0D]"
                      >
                        {slot.label}
                      </label>
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-semibold text-[#525252]">
                          ₱
                        </span>
                        <input
                          id={`rate-${slot.id}`}
                          type="number"
                          min={0}
                          step={100}
                          value={resortState.rates[slot.id]}
                          onChange={(e) => updateRate(slot.id, e.target.value)}
                          className="h-10 w-28 rounded-lg border border-[#E5E5E3] bg-[#F9F9F8] px-2.5 text-sm font-bold text-[#0D0E0D] focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-3 border-t border-[#E5E5E3] pt-3">
                    <label
                      htmlFor="rate-extra-pax"
                      className="text-xs font-semibold text-[#0D0E0D]"
                    >
                      Extra Guest Rate (per head)
                    </label>
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-semibold text-[#525252]">
                        ₱
                      </span>
                      <input
                        id="rate-extra-pax"
                        type="number"
                        min={0}
                        step={50}
                        value={resortState.rates.extraPaxRate}
                        onChange={(e) => updateRate("extraPaxRate", e.target.value)}
                        className="h-10 w-28 rounded-lg border border-[#E5E5E3] bg-[#F9F9F8] px-2.5 text-sm font-bold text-[#0D0E0D] focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
