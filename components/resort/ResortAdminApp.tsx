"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Database,
  ExternalLink,
  Lock,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
  Star,
  XCircle,
} from "lucide-react";
import { DemoBanner } from "@/components/ui/DemoBanner";
import { PinGate } from "@/components/ui/PinGate";
import { Toast } from "@/components/ui/Toast";
import { SlotCalendar } from "@/components/resort/SlotCalendar";
import {
  RESORT_DEMO_PIN,
  RESORT_OWNER_MASTER_PIN,
  RESORT_SLOTS,
  buildInitialResortState,
} from "@/lib/mockData";
import {
  getDataSourceLabel,
  loadResortStateSync,
  resetResortState,
  saveResortState,
} from "@/lib/storage";
import {
  ResortRates,
  ResortSlotStatus,
  ResortSlotType,
  ResortState,
} from "@/lib/types";
import {
  buildMessengerUrl,
  buildViberUrl,
  formatDisplayDate,
  toDateKey,
} from "@/lib/utils";
import { STUDIO_CONFIG } from "@/src/config/studio";

export function ResortAdminApp() {
  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 3);
  const [unlocked, setUnlocked] = useState(false);
  const [ownerLockedOpen, setOwnerLockedOpen] = useState(false);
  const [ownerPinInput, setOwnerPinInput] = useState("");
  const [ownerUnlocked, setOwnerUnlocked] = useState(false);
  const [ownerAuthError, setOwnerAuthError] = useState("");
  const [checkoutGuestName, setCheckoutGuestName] = useState("");

  const [resortState, setResortState] = useState<ResortState>(
    buildInitialResortState
  );
  const [viewYear, setViewYear] = useState(defaultDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(defaultDate.getMonth());
  const [selectedDateKey, setSelectedDateKey] = useState(() =>
    toDateKey(
      defaultDate.getFullYear(),
      defaultDate.getMonth(),
      defaultDate.getDate()
    )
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
  const pendingSlots = resortState.pendingBookings?.[selectedDateKey] ?? [];

  const getSlotStatus = (slotId: ResortSlotType): ResortSlotStatus => {
    if (bookedSlots.includes(slotId)) return "booked";
    if (pendingSlots.includes(slotId)) return "pending";
    return "available";
  };

  const setSlotStatus = (slotId: ResortSlotType, nextStatus: ResortSlotStatus) => {
    const nextBooked = (resortState.bookings[selectedDateKey] ?? []).filter(
      (s) => s !== slotId
    );
    const nextPending = (
      resortState.pendingBookings?.[selectedDateKey] ?? []
    ).filter((s) => s !== slotId);

    if (nextStatus === "booked") nextBooked.push(slotId);
    if (nextStatus === "pending") nextPending.push(slotId);

    const updated: ResortState = {
      ...resortState,
      bookings: {
        ...resortState.bookings,
        [selectedDateKey]: nextBooked,
      },
      pendingBookings: {
        ...(resortState.pendingBookings ?? {}),
        [selectedDateKey]: nextPending,
      },
    };
    setResortState(updated);
    saveResortState(updated);

    const slotLabel = RESORT_SLOTS.find((s) => s.id === slotId)?.label ?? slotId;
    const statusText =
      nextStatus === "booked"
        ? "Booked"
        : nextStatus === "pending"
          ? "Pending / On Hold (2 hrs)"
          : "Open";
    setToast(`${slotLabel} on ${formatDisplayDate(selectedDateKey)} → ${statusText}.`);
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

  const handleUnlockOwnerSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setOwnerAuthError("");
    try {
      const res = await fetch("/api/admin-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: ownerPinInput.trim(), role: "owner" }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setOwnerUnlocked(true);
        setOwnerPinInput("");
        setToast("Owner-only Verified Payment Name settings unlocked.");
      } else {
        setOwnerAuthError(
          data.error || `Owner PIN required (demo: ${RESORT_OWNER_MASTER_PIN}).`
        );
      }
    } catch {
      if (ownerPinInput.trim() === RESORT_OWNER_MASTER_PIN) {
        setOwnerUnlocked(true);
      } else {
        setOwnerAuthError(`Owner PIN required (demo: ${RESORT_OWNER_MASTER_PIN}).`);
      }
    }
  };

  const updateVerifiedAccount = (
    field: "label" | "accountName" | "reviewUrl",
    value: string
  ) => {
    const updated: ResortState = {
      ...resortState,
      verifiedPaymentAccount: {
        ...resortState.verifiedPaymentAccount,
        [field]: value,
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

  const rebookMessage = `Thank you for staying at Casa Verde Private Villa${
    checkoutGuestName.trim() ? `, ${checkoutGuestName.trim()}` : ""
  }! We'd be grateful for a quick review on Google:\n${
    resortState.verifiedPaymentAccount.reviewUrl ||
    "https://www.google.com/maps/search/Casa+Verde+Lipa+City"
  }\n\nNext visit, book direct with code DIRECT10 for 10% off your stay!`;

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
          title="Resort Owner Controls"
          subtitle="Manage Open, Pending / On Hold, and Booked slots or adjust live rates from your phone."
          expectedPin={RESORT_DEMO_PIN}
          role="staff"
          onUnlock={(grantedRole) => {
            setUnlocked(true);
            if (grantedRole === "owner") setOwnerUnlocked(true);
          }}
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
                Slot Calendar &amp; Rate Manager
              </h1>
              <p className="mt-1 text-xs text-[#525252]">
                Changes sync instantly to{" "}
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
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-4 text-xs font-semibold text-[#0D0E0D] hover:border-[#0D0E0D]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Defaults
              </button>
              <Link
                href="/demo/resort"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#15803D] px-5 text-xs font-semibold text-white hover:bg-[#166534]"
              >
                <span>View Live Villa</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <SlotCalendar
                year={viewYear}
                monthIndex={viewMonth}
                selectedDateKey={selectedDateKey}
                bookings={resortState.bookings}
                pendingBookings={resortState.pendingBookings}
                onSelectDate={setSelectedDateKey}
                onPrevMonth={handlePrevMonth}
                onNextMonth={handleNextMonth}
                mode="admin"
              />

              {/* 1-Tap Checkout Review & Rebook */}
              <div className="rounded-2xl border border-[#15803D]/25 bg-[#F0FDF4]/60 p-5">
                <div className="flex items-start gap-2.5">
                  <Star className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                      Post-Stay Retention
                    </p>
                    <h2 className="font-display text-base font-bold text-[#0D0E0D]">
                      1-Tap Checkout Review &amp; Rebook Message
                    </h2>
                    <p className="mt-0.5 text-xs text-[#525252]">
                      Send guests a thank-you note with your Google Review link and 10% direct rebook code (DIRECT10).
                    </p>
                  </div>
                </div>

                <input
                  type="text"
                  value={checkoutGuestName}
                  onChange={(e) => setCheckoutGuestName(e.target.value)}
                  placeholder="Guest name (optional, e.g., Ate Lisa)"
                  className="mt-4 h-11 w-full rounded-xl border border-[#E5E5E3] bg-white px-3.5 text-xs text-[#0D0E0D] focus:border-[#0D0E0D] focus:outline-none"
                />

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <a
                    href={buildMessengerUrl(
                      STUDIO_CONFIG.messengerHandle,
                      rebookMessage
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#15803D] px-4 text-xs font-semibold text-white hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send via Messenger</span>
                  </a>
                  <a
                    href={buildViberUrl(rebookMessage)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-4 text-xs font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Send via Viber</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              {/* 3-State Slot Control */}
              <div className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                  Selected Date Availability
                </p>
                <h2 className="mt-0.5 font-display text-lg font-bold text-[#0D0E0D]">
                  {formatDisplayDate(selectedDateKey)}
                </h2>

                <div className="mt-4 space-y-3">
                  {RESORT_SLOTS.map((slot) => {
                    const status = getSlotStatus(slot.id);
                    return (
                      <div
                        key={slot.id}
                        className="rounded-xl border border-[#E5E5E3] bg-white p-3.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-bold text-[#0D0E0D]">
                              {slot.label}
                            </p>
                            <p className="text-[11px] text-[#525252]">
                              {slot.hours}
                            </p>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                              status === "booked"
                                ? "bg-[#FEF2F2] text-[#DC2626]"
                                : status === "pending"
                                  ? "bg-[#FEF3C7] text-[#B45309]"
                                  : "bg-[#F0FDF4] text-[#15803D]"
                            }`}
                          >
                            {status === "booked" ? (
                              <XCircle className="h-3 w-3" />
                            ) : status === "pending" ? (
                              <Clock className="h-3 w-3" />
                            ) : (
                              <CheckCircle2 className="h-3 w-3" />
                            )}
                            {status === "booked"
                              ? "Booked"
                              : status === "pending"
                                ? "On Hold"
                                : "Open"}
                          </span>
                        </div>

                        <div className="mt-3 grid grid-cols-3 gap-1.5">
                          {(
                            [
                              { id: "available", label: "Open" },
                              { id: "pending", label: "On Hold" },
                              { id: "booked", label: "Booked" },
                            ] as const
                          ).map((opt) => {
                            const active = status === opt.id;
                            const activeClass =
                              opt.id === "available"
                                ? "border-[#15803D] bg-[#15803D] text-white"
                                : opt.id === "pending"
                                  ? "border-[#D97706] bg-[#D97706] text-white"
                                  : "border-[#DC2626] bg-[#DC2626] text-white";
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setSlotStatus(slot.id, opt.id)}
                                className={`h-9 rounded-full border text-[11px] font-semibold transition-colors ${
                                  active
                                    ? activeClass
                                    : "border-[#E5E5E3] bg-[#F9F9F8] text-[#525252] hover:border-[#0D0E0D] hover:text-[#0D0E0D]"
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Rate Editor */}
              <div className="rounded-2xl border border-[#E5E5E3] bg-white p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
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
                        <span className="font-mono text-xs font-semibold text-[#525252]">
                          ₱
                        </span>
                        <input
                          id={`rate-${slot.id}`}
                          type="text"
                          inputMode="numeric"
                          value={
                            resortState.rates[slot.id] === 0
                              ? ""
                              : String(resortState.rates[slot.id])
                          }
                          onChange={(e) => {
                            const raw = e.target.value.replace(/[^\d]/g, "");
                            updateRate(slot.id, raw === "" ? "0" : raw);
                          }}
                          onBlur={(e) => {
                            const num = Math.max(0, Math.min(250000, Number(e.target.value) || 0));
                            updateRate(slot.id, String(num));
                          }}
                          placeholder="0"
                          className="h-11 w-28 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-2.5 font-mono text-base font-bold tabular-nums text-[#0D0E0D] focus:border-[#0D0E0D] focus:bg-white focus:outline-none sm:text-sm"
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
                      <span className="font-mono text-xs font-semibold text-[#525252]">
                        ₱
                      </span>
                      <input
                        id="rate-extra-pax"
                        type="text"
                        inputMode="numeric"
                        value={
                          resortState.rates.extraPaxRate === 0
                            ? ""
                            : String(resortState.rates.extraPaxRate)
                        }
                        onChange={(e) => {
                          const raw = e.target.value.replace(/[^\d]/g, "");
                          updateRate("extraPaxRate", raw === "" ? "0" : raw);
                        }}
                        onBlur={(e) => {
                          const num = Math.max(0, Math.min(50000, Number(e.target.value) || 0));
                          updateRate("extraPaxRate", String(num));
                        }}
                        placeholder="0"
                        className="h-11 w-28 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-2.5 font-mono text-base font-bold tabular-nums text-[#0D0E0D] focus:border-[#0D0E0D] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Owner-Locked Verified Payment Account Config */}
              <div className="rounded-2xl border border-[#0D0E0D]/20 bg-[#F9F9F8] p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Lock className="h-4 w-4 text-[#0D0E0D]" />
                    <h3 className="font-display text-sm font-bold text-[#0D0E0D]">
                      Owner-Locked Verified Account
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#15803D]">
                    <ShieldCheck className="h-3 w-3" />
                    {ownerUnlocked ? "Unlocked" : "Staff-Locked"}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#525252]">
                  Staff/caretakers can block dates without altering your verified payment account name displayed on booking slips.
                </p>

                {!ownerUnlocked ? (
                  <div className="mt-3">
                    {!ownerLockedOpen ? (
                      <button
                        type="button"
                        onClick={() => setOwnerLockedOpen(true)}
                        className="h-10 w-full rounded-full border border-[#0D0E0D] bg-white text-xs font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
                      >
                        Unlock with Owner Master PIN
                      </button>
                    ) : (
                      <form onSubmit={handleUnlockOwnerSettings} className="space-y-2">
                        <div className="flex gap-2">
                          <input
                            type="password"
                            inputMode="numeric"
                            value={ownerPinInput}
                            onChange={(e) => setOwnerPinInput(e.target.value)}
                            placeholder={`Demo Owner PIN: ${RESORT_OWNER_MASTER_PIN}`}
                            className="h-10 flex-1 rounded-xl border border-[#E5E5E3] bg-white px-3 font-mono text-xs focus:border-[#0D0E0D] focus:outline-none"
                          />
                          <button
                            type="submit"
                            className="h-10 rounded-full bg-[#0D0E0D] px-4 text-xs font-semibold text-white hover:bg-[#1F201F]"
                          >
                            Verify
                          </button>
                        </div>
                        {ownerAuthError && (
                          <p className="text-[11px] font-semibold text-[#B91C1C]">
                            {ownerAuthError}
                          </p>
                        )}
                      </form>
                    )}
                  </div>
                ) : (
                  <div className="mt-3 space-y-3">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-[#0D0E0D]">
                        Registered Account Name
                      </label>
                      <input
                        type="text"
                        value={resortState.verifiedPaymentAccount.accountName}
                        onChange={(e) =>
                          updateVerifiedAccount("accountName", e.target.value)
                        }
                        className="h-10 w-full rounded-xl border border-[#E5E5E3] bg-white px-3 text-xs font-semibold text-[#0D0E0D] focus:border-[#0D0E0D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-[#0D0E0D]">
                        Google Review Link
                      </label>
                      <input
                        type="url"
                        value={resortState.verifiedPaymentAccount.reviewUrl}
                        onChange={(e) =>
                          updateVerifiedAccount("reviewUrl", e.target.value)
                        }
                        className="h-10 w-full rounded-xl border border-[#E5E5E3] bg-white px-3 text-xs text-[#0D0E0D] focus:border-[#0D0E0D] focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
