"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Database,
  ExternalLink,
  Minus,
  Plus,
  RotateCcw,
} from "lucide-react";
import { DemoBanner } from "@/components/ui/DemoBanner";
import { PinGate } from "@/components/ui/PinGate";
import { Toast } from "@/components/ui/Toast";
import {
  COURT_DEMO_PIN,
  COURT_HOURS,
  COURT_LIST,
  buildInitialCourtState,
  formatCourtHourLabel,
} from "@/lib/mockData";
import {
  getDataSourceLabel,
  loadCourtStateSync,
  resetCourtState,
  saveCourtState,
} from "@/lib/storage";
import { CourtId, CourtSlotStatus, CourtState } from "@/lib/types";
import { toDateKey } from "@/lib/utils";

export function CourtAdminApp() {
  const [unlocked, setUnlocked] = useState(false);
  const [courtState, setCourtState] = useState<CourtState>(buildInitialCourtState);
  const [dataSource, setDataSource] = useState("Interactive Demo Mode");
  const [toast, setToast] = useState<string | null>(null);

  const dateOptions = useMemo(() => {
    const base = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const dt = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      return {
        key: toDateKey(dt.getFullYear(), dt.getMonth(), dt.getDate()),
        label:
          i === 0
            ? "Today"
            : dt.toLocaleDateString("en-PH", {
                weekday: "short",
                month: "short",
                day: "numeric",
              }),
      };
    });
  }, []);

  const [selectedDateKey, setSelectedDateKey] = useState(
    () => dateOptions[0]?.key ?? ""
  );
  const [selectedCourtId, setSelectedCourtId] = useState<CourtId>("court-1");

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      setCourtState(loadCourtStateSync());
      setDataSource(getDataSourceLabel());
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const mapKey = `${selectedDateKey}__${selectedCourtId}`;
  const slotMap = courtState.slotStatuses[mapKey] ?? {};

  const cycleStatus = (hour: string) => {
    const current: CourtSlotStatus = slotMap[hour] ?? "available";
    const next: CourtSlotStatus =
      current === "available"
        ? "pending"
        : current === "pending"
          ? "booked"
          : "available";

    const updated: CourtState = {
      ...courtState,
      slotStatuses: {
        ...courtState.slotStatuses,
        [mapKey]: {
          ...slotMap,
          [hour]: next,
        },
      },
    };
    setCourtState(updated);
    saveCourtState(updated);
    setToast(
      `${formatCourtHourLabel(hour)} → ${
        next === "available"
          ? "Open"
          : next === "pending"
            ? "On Hold"
            : "Booked"
      }.`
    );
  };

  const adjustOpenPlay = (field: "filled" | "cap", delta: number) => {
    const nextVal =
      field === "filled"
        ? Math.max(
            0,
            Math.min(courtState.openPlay.cap, courtState.openPlay.filled + delta)
          )
        : Math.max(
            Math.max(4, courtState.openPlay.filled),
            Math.min(40, courtState.openPlay.cap + delta)
          );
    const updated: CourtState = {
      ...courtState,
      openPlay: { ...courtState.openPlay, [field]: nextVal },
    };
    setCourtState(updated);
    saveCourtState(updated);
  };

  const toggleEquipment = (id: string) => {
    const updated: CourtState = {
      ...courtState,
      equipment: courtState.equipment.map((eq) =>
        eq.id === id ? { ...eq, available: !eq.available } : eq
      ),
    };
    setCourtState(updated);
    saveCourtState(updated);
    const target = updated.equipment.find((e) => e.id === id);
    if (target) {
      setToast(`${target.name} marked ${target.available ? "Available" : "Out of Stock"}.`);
    }
  };

  const handleReset = () => {
    const fresh = resetCourtState();
    setCourtState(fresh);
    setToast("Court schedule & Open-Play reset to defaults.");
  };

  return (
    <div className="min-h-screen bg-white pb-16 text-[#0D0E0D]">
      <DemoBanner
        demoName="Lipa Rally Court Admin"
        customerHref="/demo/court"
        adminHref="/demo/court/admin"
        isAdmin
      />
      <Toast message={toast} onClose={() => setToast(null)} />

      {!unlocked ? (
        <PinGate
          title="Court Owner Controls"
          subtitle="Cycle hourly slots between Open / On Hold / Booked, manage the Open-Play queue, and toggle rental equipment stock."
          expectedPin={COURT_DEMO_PIN}
          role="staff"
          onUnlock={() => setUnlocked(true)}
        />
      ) : (
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#E5E5E3] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
                <Database className="h-3.5 w-3.5" />
                {dataSource}
              </p>
              <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0D0E0D] sm:text-3xl">
                Court Schedule &amp; Open-Play Manager
              </h1>
              <p className="mt-1 text-xs text-[#525252]">
                Tap any hour to cycle Open → On Hold (amber) → Booked (red). Syncs immediately to{" "}
                <Link href="/demo/court" className="font-semibold text-[#0D0E0D] underline">
                  /demo/court
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-4 text-xs font-semibold text-[#0D0E0D] hover:border-[#0D0E0D]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Defaults
              </button>
              <Link
                href="/demo/court"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#15803D] px-5 text-xs font-semibold text-white hover:bg-[#166534]"
              >
                <span>View Live Court</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="rounded-2xl border border-[#E5E5E3] bg-white p-5">
                <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
                  {dateOptions.map((d) => (
                    <button
                      key={d.key}
                      type="button"
                      onClick={() => setSelectedDateKey(d.key)}
                      className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold ${
                        selectedDateKey === d.key
                          ? "border-[#0D0E0D] bg-[#0D0E0D] text-white"
                          : "border-[#E5E5E3] bg-[#F9F9F8] text-[#0D0E0D]"
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {COURT_LIST.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedCourtId(c.id)}
                      className={`h-11 rounded-xl border text-xs font-bold ${
                        selectedCourtId === c.id
                          ? "border-[#15803D] bg-[#F0FDF4] text-[#15803D]"
                          : "border-[#E5E5E3] bg-[#F9F9F8] text-[#525252]"
                      }`}
                    >
                      {c.shortName}
                    </button>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {COURT_HOURS.map((hour) => {
                    const status: CourtSlotStatus = slotMap[hour] ?? "available";
                    const styles =
                      status === "booked"
                        ? "border-[#DC2626] bg-[#DC2626] text-white"
                        : status === "pending"
                          ? "border-[#D97706] bg-[#D97706] text-white"
                          : "border-[#15803D]/30 bg-[#F0FDF4] text-[#15803D]";
                    return (
                      <button
                        key={hour}
                        type="button"
                        onClick={() => cycleStatus(hour)}
                        className={`flex h-16 flex-col items-center justify-center rounded-xl border font-mono transition-colors ${styles}`}
                      >
                        <span className="text-xs font-bold tabular-nums">
                          {formatCourtHourLabel(hour)}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider opacity-90">
                          {status === "available"
                            ? "Open"
                            : status === "pending"
                              ? "On Hold"
                              : "Booked"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-4">
              {/* Open-Play Queue Controls */}
              <div className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                  Live Open-Play Queue
                </p>
                <h2 className="mt-0.5 font-display text-base font-bold text-[#0D0E0D]">
                  {courtState.openPlay.title}
                </h2>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between rounded-xl border border-[#E5E5E3] bg-white p-3">
                    <span className="text-xs font-semibold text-[#0D0E0D]">
                      Players Filled
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => adjustOpenPlay("filled", -1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E3]"
                        aria-label="Decrease filled"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center font-mono text-sm font-bold tabular-nums">
                        {courtState.openPlay.filled}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustOpenPlay("filled", 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E3]"
                        aria-label="Increase filled"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#E5E5E3] bg-white p-3">
                    <span className="text-xs font-semibold text-[#0D0E0D]">
                      Headcount Cap
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => adjustOpenPlay("cap", -1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E3]"
                        aria-label="Decrease cap"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center font-mono text-sm font-bold tabular-nums">
                        {courtState.openPlay.cap}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustOpenPlay("cap", 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E3]"
                        aria-label="Increase cap"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Equipment Stock Toggles */}
              <div className="rounded-2xl border border-[#E5E5E3] bg-white p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                  Equipment Rentals
                </p>
                <h2 className="mt-0.5 font-display text-base font-bold text-[#0D0E0D]">
                  Toggle Rental Stock
                </h2>
                <div className="mt-4 space-y-2.5">
                  {courtState.equipment.map((eq) => (
                    <div
                      key={eq.id}
                      className="flex items-center justify-between rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-3"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#0D0E0D]">
                          {eq.name}
                        </p>
                        <p className="font-mono text-[11px] text-[#525252]">
                          ₱{eq.price} {eq.unit}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleEquipment(eq.id)}
                        className={`h-9 min-w-[96px] rounded-full px-3 text-xs font-semibold transition-colors ${
                          eq.available
                            ? "bg-[#15803D] text-white"
                            : "border border-[#E5E5E3] bg-white text-[#525252]"
                        }`}
                      >
                        {eq.available ? "Available" : "Out"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
