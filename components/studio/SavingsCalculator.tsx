"use client";

import React, { useState } from "react";
import { Calculator } from "lucide-react";
import { formatPHP } from "@/lib/utils";

export function SavingsCalculator() {
  const [vertical, setVertical] = useState<"resort" | "cafe">("resort");
  const [monthlyCount, setMonthlyCount] = useState(8);
  const [ticketSize, setTicketSize] = useState(8500);

  const handleSwitch = (next: "resort" | "cafe") => {
    setVertical(next);
    if (next === "resort") {
      setMonthlyCount(8);
      setTicketSize(8500);
    } else {
      setMonthlyCount(120);
      setTicketSize(320);
    }
  };

  const commissionRate = vertical === "resort" ? 0.15 : 0.25;
  const monthlyGross = monthlyCount * ticketSize;
  const monthlyCommission = Math.round(monthlyGross * commissionRate);
  const annualCommission = monthlyCommission * 12;
  const buildEstimate = 6500;
  const feePerTransaction = Math.max(1, ticketSize * commissionRate);
  const paybackTransactions = Math.max(
    1,
    Math.ceil(buildEstimate / feePerTransaction)
  );

  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-5 sm:p-7">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E3] pb-5 md:flex-row md:items-center">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#15803D]">
            <Calculator className="h-3.5 w-3.5" />
            Commission-Savings Calculator
          </p>
          <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[#0D0E0D] sm:text-2xl">
            How much stays in your pocket every year?
          </h3>
        </div>

        <div className="inline-flex rounded-full border border-[#E5E5E3] bg-white p-1">
          <button
            type="button"
            onClick={() => handleSwitch("resort")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              vertical === "resort"
                ? "bg-[#15803D] text-white"
                : "text-[#525252] hover:text-[#0D0E0D]"
            }`}
          >
            Resorts (15% OTA Fee)
          </button>
          <button
            type="button"
            onClick={() => handleSwitch("cafe")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              vertical === "cafe"
                ? "bg-[#15803D] text-white"
                : "text-[#525252] hover:text-[#0D0E0D]"
            }`}
          >
            Cafes (25% App Fee)
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <div className="mb-2 flex items-baseline justify-between text-xs">
              <label
                htmlFor="calc-count"
                className="font-semibold text-[#0D0E0D]"
              >
                Monthly Direct-Convertible{" "}
                {vertical === "resort" ? "Bookings" : "Orders"}
              </label>
              <span className="font-mono text-sm font-bold tabular-nums text-[#0D0E0D]">
                {monthlyCount} / mo
              </span>
            </div>
            <input
              id="calc-count"
              type="range"
              min={vertical === "resort" ? 2 : 20}
              max={vertical === "resort" ? 30 : 400}
              step={vertical === "resort" ? 1 : 10}
              value={monthlyCount}
              onChange={(e) => setMonthlyCount(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E5E5E3] accent-[#15803D]"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-[#737373]">
              <span>{vertical === "resort" ? "2" : "20"}</span>
              <span>{vertical === "resort" ? "30" : "400"}</span>
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-baseline justify-between text-xs">
              <label
                htmlFor="calc-ticket"
                className="font-semibold text-[#0D0E0D]"
              >
                Average {vertical === "resort" ? "Booking Rate" : "Order Ticket"}
              </label>
              <span className="font-mono text-sm font-bold tabular-nums text-[#0D0E0D]">
                {formatPHP(ticketSize)}
              </span>
            </div>
            <input
              id="calc-ticket"
              type="range"
              min={vertical === "resort" ? 2500 : 150}
              max={vertical === "resort" ? 25000 : 1500}
              step={vertical === "resort" ? 500 : 50}
              value={ticketSize}
              onChange={(e) => setTicketSize(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E5E5E3] accent-[#15803D]"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-[#737373]">
              <span>{vertical === "resort" ? "₱2,500" : "₱150"}</span>
              <span>{vertical === "resort" ? "₱25,000" : "₱1,500"}</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5E5E3] bg-white p-5 lg:col-span-5">
          <div className="space-y-3">
            <div className="flex items-baseline justify-between border-b border-[#E5E5E3] pb-3">
              <span className="text-xs font-medium text-[#525252]">
                Est. Annual Commission Lost
              </span>
              <span className="font-mono text-2xl font-bold tabular-nums text-[#0D0E0D]">
                {formatPHP(annualCommission)}
              </span>
            </div>
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-[#525252]">Monthly Fees Surrendered</span>
              <span className="font-mono font-semibold tabular-nums text-[#0D0E0D]">
                {formatPHP(monthlyCommission)} / mo
              </span>
            </div>
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-[#525252]">Directmark Build (One-Time)</span>
              <span className="font-mono font-semibold text-[#15803D]">
                ₱4,999 – ₱8,500
              </span>
            </div>
            <div className="rounded-xl border border-[#15803D]/25 bg-[#F0FDF4] px-3.5 py-2.5 text-center">
              <p className="font-mono text-xs font-bold text-[#15803D]">
                Pays for itself in ~{paybackTransactions} direct{" "}
                {vertical === "resort" ? "booking" : "order"}
                {paybackTransactions === 1 ? "" : "s"}
              </p>
              <p className="mt-0.5 text-[10px] text-[#525252]">
                Illustrative estimate at {Math.round(commissionRate * 100)}% commission rate vs. ₱6,500 Founding build.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
