"use client";

import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Calendar,
  Check,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Users,
} from "lucide-react";
import { DemoBanner } from "@/components/ui/DemoBanner";
import { DemoLang, LangToggle } from "@/components/ui/LangToggle";
import { Toast } from "@/components/ui/Toast";
import { SlotCalendar } from "@/components/resort/SlotCalendar";
import { VerifiedSlipModal } from "@/components/resort/VerifiedSlipModal";
import { GuestGuidebookTab } from "@/components/resort/GuestGuidebookTab";
import {
  RESORT_ADDONS,
  RESORT_SLOTS,
  buildInitialResortState,
} from "@/lib/mockData";
import { loadResortStateSync } from "@/lib/storage";
import { ResortSlotType, ResortState } from "@/lib/types";
import { formatDisplayDate, formatPHP, toDateKey } from "@/lib/utils";

export function ResortDemoApp() {
  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 3);
  const [resortState, setResortState] = useState<ResortState>(
    buildInitialResortState
  );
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
  const [selectedSlotId, setSelectedSlotId] = useState<ResortSlotType>("day_tour");
  const [guests, setGuests] = useState(12);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [lang, setLang] = useState<DemoLang>("en");
  const [slipOpen, setSlipOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) setResortState(loadResortStateSync());
    });
    const onStorage = () => setResortState(loadResortStateSync());
    window.addEventListener("storage", onStorage);
    return () => {
      cancelled = true;
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const bookedSlotsForDate = resortState.bookings[selectedDateKey] ?? [];
  const pendingSlotsForDate = (
    resortState.pendingBookings?.[selectedDateKey] ?? []
  ).filter((s) => !bookedSlotsForDate.includes(s));
  const selectedSlotBooked = bookedSlotsForDate.includes(selectedSlotId);
  const selectedSlotPending = pendingSlotsForDate.includes(selectedSlotId);

  const activeSlot =
    RESORT_SLOTS.find((s) => s.id === selectedSlotId) ?? RESORT_SLOTS[0];
  const baseRate = resortState.rates[selectedSlotId];
  const extraPaxCount = Math.max(0, guests - activeSlot.basePax);
  const extraPaxFee = extraPaxCount * resortState.rates.extraPaxRate;
  const selectedAddOns = RESORT_ADDONS.filter((a) =>
    selectedAddOnIds.includes(a.id)
  );
  const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + a.price, 0);
  const totalAmount = baseRate + extraPaxFee + addOnsTotal;
  const downpayment = Math.round(totalAmount * 0.5);

  const handleSelectDate = (dateKey: string) => {
    setSelectedDateKey(dateKey);
    const taken = resortState.bookings[dateKey] ?? [];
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

  return (
    <div className="min-h-screen bg-white pb-28 lg:pb-12">
      <DemoBanner
        demoName="Casa Verde Private Villa"
        customerHref="/demo/resort"
        adminHref="/demo/resort/admin"
      />
      <Toast message={toast} onClose={() => setToast(null)} />

      {/* Editorial Hero Gallery */}
      <section className="border-b border-[#E5E5E3] bg-[#F9F9F8]">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          <div className="grid grid-cols-1 gap-2.5 overflow-hidden rounded-2xl sm:h-[420px] sm:grid-cols-12 lg:h-[460px]">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white sm:col-span-8 sm:aspect-auto sm:h-full">
              <img
                src="/assets/resort-pool-hero.jpg"
                alt="Casa Verde Private Villa pool and terrace"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:col-span-4 sm:h-full sm:grid-cols-1 sm:grid-rows-2">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white sm:aspect-auto sm:h-full">
                <img
                  src="/assets/resort-villa-interior.jpg"
                  alt="Casa Verde Private Villa bedroom suite"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white sm:aspect-auto sm:h-full">
                <img
                  src="/assets/resort-cabana-cottage.jpg"
                  alt="Casa Verde Private Villa open-air dining gazebo"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>
                    {lang === "tl"
                      ? "Verified Official Direct Hub"
                      : "Official Verified Direct Hub"}
                  </span>
                </span>
                <LangToggle value={lang} onChange={setLang} />
              </div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#0D0E0D] sm:text-4xl">
                Casa Verde Private Villa
              </h1>
              <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#525252]">
                <MapPin className="h-4 w-4 text-[#15803D]" />
                Brgy. Dagatan, Lipa, Batangas · 15 mins from STAR Tollway
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 md:max-w-md md:justify-end">
              {[
                "Private Hot Spring Pool",
                "3 Air-Conditioned Rooms",
                "Videoke Unlimited",
                "100 Mbps Wi-Fi",
                "Up to 20 Guests",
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

      {/* Dual Tab Switcher */}
      <div className="sticky top-[44px] z-20 border-b border-[#E5E5E3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl gap-2 px-4 py-2.5 sm:px-6">
          <button
            type="button"
            onClick={() => setActiveTab("book")}
            className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border text-xs font-semibold transition-colors sm:flex-none sm:px-5 sm:text-sm ${
              activeTab === "book"
                ? "border-[#15803D] bg-[#15803D] text-white"
                : "border-[#E5E5E3] bg-[#F9F9F8] text-[#525252] hover:text-[#0D0E0D]"
            }`}
          >
            <Calendar className="h-4 w-4" />
            <span>{lang === "tl" ? "Mag-Book Direct" : "Book Direct"}</span>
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
            <span className="sm:hidden">
              {lang === "tl" ? "Gabay (-10%)" : "Guidebook (-10%)"}
            </span>
            <span className="hidden sm:inline">
              {lang === "tl" ? "Guest Guidebook (-10% Direct)" : "Guest Guidebook (Save 10%)"}
            </span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === "guide" ? (
          <GuestGuidebookTab onNotify={(msg) => setToast(msg)} />
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <SlotCalendar
                year={viewYear}
                monthIndex={viewMonth}
                selectedDateKey={selectedDateKey}
                bookings={resortState.bookings}
                pendingBookings={resortState.pendingBookings}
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
                    {pendingSlotsForDate.length > 0
                      ? ` (${pendingSlotsForDate.length} on hold)`
                      : ""}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {RESORT_SLOTS.map((slot) => {
                    const isBooked = bookedSlotsForDate.includes(slot.id);
                    const isPending = pendingSlotsForDate.includes(slot.id);
                    const isSelected = selectedSlotId === slot.id && !isBooked;
                    const rate = resortState.rates[slot.id];

                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={isBooked}
                        onClick={() => setSelectedSlotId(slot.id)}
                        className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                          isBooked
                            ? "cursor-not-allowed border-[#E5E5E3] bg-white opacity-60"
                            : isSelected
                              ? isPending
                                ? "border-[#D97706] bg-[#FFFBEB] ring-1 ring-[#D97706]/25"
                                : "border-[#15803D] bg-white ring-1 ring-[#15803D]/25"
                              : isPending
                                ? "border-[#D97706]/40 bg-[#FFFBEB]/60 hover:border-[#D97706]"
                                : "border-[#E5E5E3] bg-white hover:border-[#15803D]"
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-display text-sm font-bold text-[#0D0E0D]">
                              {slot.label}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                                isBooked
                                  ? "bg-[#FEF2F2] text-[#DC2626]"
                                  : isPending
                                    ? "bg-[#FEF3C7] text-[#B45309]"
                                    : isSelected
                                      ? "bg-[#15803D] text-white"
                                      : "bg-[#F0FDF4] text-[#15803D]"
                              }`}
                            >
                              {isBooked
                                ? "Booked"
                                : isPending
                                  ? "On Hold"
                                  : isSelected
                                    ? "Selected"
                                    : "Open"}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] font-semibold text-[#525252]">
                            {slot.hours}
                          </p>
                          <p className="mt-1.5 text-[11px] leading-snug text-[#6B7280]">
                            {isPending
                              ? "Temporarily on hold awaiting deposit — inquire to join waitlist."
                              : slot.description}
                          </p>
                        </div>

                        <div className="mt-3 flex items-baseline justify-between border-t border-[#E5E5E3] pt-2.5">
                          <span className="font-mono text-base font-extrabold text-[#0D0E0D]">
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
                  {lang === "tl" ? "Step 3 · Instant Quote" : "Step 3 · Instant Quote & Deposit"}
                </p>
                <h3 className="mt-0.5 font-display text-xl font-bold text-[#0D0E0D]">
                  {lang === "tl" ? "Kalkulador ng Rate" : "Direct Rate Calculator"}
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
                        {formatPHP(resortState.rates.extraPaxRate)}/extra head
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
                      onClick={() => setGuests((g) => Math.min(20, g + 1))}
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
                                  : "border-[#9CA3AF] bg-white"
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
                  <div className="flex justify-between border-t border-[#E5E5E3] pt-3 text-base font-extrabold text-[#0D0E0D]">
                    <span>Total Rental Fee</span>
                    <span className="font-mono">{formatPHP(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between rounded-xl border border-[#15803D]/25 bg-[#F0FDF4] px-3 py-2.5 text-sm font-bold text-[#15803D]">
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
                      : selectedSlotPending
                        ? "bg-[#D97706] text-white hover:bg-[#B45309]"
                        : "bg-[#15803D] text-white hover:bg-[#166534]"
                  }`}
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>
                    {selectedSlotBooked
                      ? lang === "tl"
                        ? "Puno na ang Petsang Ito"
                        : "All Slots Booked on This Date"
                      : selectedSlotPending
                        ? lang === "tl"
                          ? "Mag-inquire / Waitlist sa Slot"
                          : "Inquire / Waitlist This Slot"
                        : lang === "tl"
                          ? "Kunin ang Verified Booking Slip"
                          : "Get Verified Booking Slip"}
                  </span>
                </button>

                <p className="mt-3 text-center text-[11px] leading-relaxed text-[#525252]">
                  Direct pricing with no platform service fees. Verified account name locks inside your official slip before you send a deposit.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Sticky Bottom Booking Bar — Mobile/Tablet only (hidden on desktop) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E5E3] bg-white/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
              {formatDisplayDate(selectedDateKey)} · {activeSlot.shortLabel}
            </p>
            <p className="font-mono text-base font-extrabold leading-tight text-[#0D0E0D]">
              {formatPHP(downpayment)}{" "}
              <span className="font-sans text-xs font-medium text-[#525252]">
                50% deposit
              </span>
            </p>
          </div>
          <button
            type="button"
            disabled={selectedSlotBooked}
            onClick={() => setSlipOpen(true)}
            className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-xs font-semibold ${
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

      <VerifiedSlipModal
        isOpen={slipOpen}
        dateKey={selectedDateKey}
        slot={activeSlot}
        baseRate={baseRate}
        guests={guests}
        extraPaxCount={extraPaxCount}
        extraPaxFee={extraPaxFee}
        selectedAddOns={selectedAddOns}
        totalAmount={totalAmount}
        downpayment={downpayment}
        verifiedPaymentAccount={resortState.verifiedPaymentAccount}
        lang={lang}
        onClose={() => setSlipOpen(false)}
        onNotify={(msg) => setToast(msg)}
      />
    </div>
  );
}
