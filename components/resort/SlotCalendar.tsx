"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ResortBookingsMap } from "@/lib/types";
import { toDateKey } from "@/lib/utils";

interface SlotCalendarProps {
  year: number;
  monthIndex: number;
  selectedDateKey: string;
  bookings: ResortBookingsMap;
  onSelectDate: (dateKey: string) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  mode?: "guest" | "admin";
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function SlotCalendar({
  year,
  monthIndex,
  selectedDateKey,
  bookings,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
  mode = "guest",
}: SlotCalendarProps) {
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const monthLabel = new Date(year, monthIndex, 1).toLocaleDateString("en-PH", {
    month: "long",
    year: "numeric",
  });

  const todayKey = (() => {
    const now = new Date();
    return toDateKey(now.getFullYear(), now.getMonth(), now.getDate());
  })();

  const cells: Array<number | null> = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="rounded-xl border border-[#E5E5E3] bg-white p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-display text-base font-bold text-[#0D0E0D] sm:text-lg">
            {monthLabel}
          </h3>
          <p className="text-[11px] text-[#525252]">
            {mode === "admin"
              ? "Tap any date to toggle Day / Night / 22-Hr / Cottage slots"
              : "Tap a date to inspect open slots & rates"}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onPrevMonth}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E5E3] bg-[#F9F9F8] text-[#0D0E0D] hover:bg-white"
            aria-label="Previous month"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onNextMonth}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E5E3] bg-[#F9F9F8] text-[#0D0E0D] hover:bg-white"
            aria-label="Next month"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="mb-1.5 grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
        {WEEKDAYS.map((wd) => (
          <div key={wd} className="py-1">
            {wd}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="h-12 sm:h-14" />;
          }

          const key = toDateKey(year, monthIndex, day);
          const bookedSlots = bookings[key] ?? [];
          const isSelected = key === selectedDateKey;
          const isToday = key === todayKey;
          const isPast = mode === "guest" && key < todayKey;
          const isFullyBooked = bookedSlots.length >= 4;
          const hasSomeBooked = bookedSlots.length > 0 && bookedSlots.length < 4;

          return (
            <button
              key={key}
              type="button"
              disabled={isPast}
              onClick={() => onSelectDate(key)}
              className={`relative flex h-12 flex-col items-center justify-center rounded-lg border text-xs font-semibold transition-all sm:h-14 ${
                isSelected
                  ? "border-[#15803D] bg-[#15803D] text-white"
                  : isPast
                    ? "cursor-not-allowed border-[#F3F4F6] bg-[#F9F9F8] text-[#D1D5DB]"
                    : isFullyBooked
                      ? "border-[#0D0E0D]/30 bg-[#0D0E0D]/5 text-[#0D0E0D] hover:border-[#0D0E0D]"
                      : hasSomeBooked
                        ? "border-[#E5E5E3] bg-[#F9F9F8] text-[#0D0E0D] hover:border-[#15803D]"
                        : "border-[#E5E5E3] bg-white text-[#0D0E0D] hover:border-[#15803D]"
              }`}
            >
              <span className={isToday && !isSelected ? "underline decoration-[#15803D] decoration-2 underline-offset-2" : ""}>
                {day}
              </span>

              {/* Availability Dots */}
              {!isPast && (
                <div className="mt-1 flex items-center gap-0.5">
                  {[0, 1, 2, 3].map((dotIdx) => {
                    const slotTaken = dotIdx < bookedSlots.length;
                    return (
                      <span
                        key={dotIdx}
                        className={`h-1 w-1 rounded-full ${
                          isSelected
                            ? slotTaken
                              ? "bg-white/40"
                              : "bg-white"
                            : slotTaken
                              ? "bg-[#0D0E0D]"
                              : "bg-[#15803D]"
                        }`}
                      />
                    );
                  })}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#E5E5E3] pt-3 text-[11px] font-medium text-[#525252]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#15803D]" />
          Open Slot
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#0D0E0D]" />
          Booked Slot
        </span>
        <span className="text-[10px] text-[#6B7280]">
          (4 dots = Day · Night · 22-Hr · Cottage)
        </span>
      </div>
    </div>
  );
}
