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
import { CAFE_DEMO_PIN, INITIAL_CAFE_ITEMS } from "@/lib/mockData";
import {
  getDataSourceLabel,
  loadCafeItemsSync,
  resetCafeItems,
  saveCafeItems,
} from "@/lib/storage";
import { CafeItem } from "@/lib/types";

export function CafeAdminApp() {
  const [unlocked, setUnlocked] = useState(false);
  const [items, setItems] = useState<CafeItem[]>(INITIAL_CAFE_ITEMS);
  const [toast, setToast] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState("Interactive Demo Mode");

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      setItems(loadCafeItemsSync());
      setDataSource(getDataSourceLabel());
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleAvailability = (id: string) => {
    const updated = items.map((item) =>
      item.id === id ? { ...item, available: !item.available } : item
    );
    setItems(updated);
    saveCafeItems(updated);
    const target = updated.find((i) => i.id === id);
    if (target) {
      setToast(
        `${target.name} marked ${target.available ? "Available" : "Sold Out"}.`
      );
    }
  };

  const updatePrice = (id: string, raw: string) => {
    const value = Math.max(0, Number(raw) || 0);
    const updated = items.map((item) =>
      item.id === id ? { ...item, price: value } : item
    );
    setItems(updated);
    saveCafeItems(updated);
  };

  const handleReset = () => {
    const fresh = resetCafeItems();
    setItems(fresh);
    setToast("Cafe menu reset to default Lipa seed data.");
  };

  const availableCount = items.filter((i) => i.available).length;
  const soldOutCount = items.length - availableCount;

  return (
    <div className="min-h-screen bg-white pb-16">
      <DemoBanner
        demoName="Kape Lipa Roastery Admin"
        customerHref="/demo/cafe"
        adminHref="/demo/cafe/admin"
        isAdmin
      />
      <Toast message={toast} onClose={() => setToast(null)} />

      {!unlocked ? (
        <PinGate
          title="Cafe Owner Admin"
          subtitle="Toggle Available / Sold Out items and update live PHP menu prices directly from your phone."
          expectedPin={CAFE_DEMO_PIN}
          onUnlock={() => setUnlocked(true)}
        />
      ) : (
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#E5E5E3] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0D0E0D]">
                <Database className="h-3.5 w-3.5" />
                {dataSource}
              </p>
              <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0D0E0D] sm:text-3xl">
                Quick Inventory &amp; Price Manager
              </h1>
              <p className="mt-1 text-xs text-[#525252]">
                Changes save immediately and sync straight to{" "}
                <Link href="/demo/cafe" className="font-semibold text-[#0D0E0D] underline">
                  /demo/cafe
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
                href="/demo/cafe"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#0D0E0D] px-4 text-xs font-semibold text-white hover:bg-[#1F201F]"
              >
                <span>Preview Live Menu</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Summary KPI Row */}
          <div className="mb-6 grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-[#E5E5E3] bg-[#F9F9F8] p-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                Total SKUs
              </p>
              <p className="mt-0.5 font-display text-2xl font-extrabold text-[#0D0E0D]">
                {items.length}
              </p>
            </div>
            <div className="rounded-lg border border-[#15803D]/25 bg-white p-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                Available
              </p>
              <p className="mt-0.5 font-display text-2xl font-extrabold text-[#15803D]">
                {availableCount}
              </p>
            </div>
            <div className="rounded-lg border border-[#E5E5E3] bg-white p-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#0D0E0D]">
                Sold Out
              </p>
              <p className="mt-0.5 font-display text-2xl font-extrabold text-[#0D0E0D]">
                {soldOutCount}
              </p>
            </div>
          </div>

          {/* Inventory List */}
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`h-14 w-14 shrink-0 rounded-lg border border-[#E5E5E3] object-cover ${
                      item.available ? "" : "grayscale opacity-60"
                    }`}
                  />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                      {item.category}
                    </p>
                    <h2 className="font-display text-sm font-bold text-[#0D0E0D] sm:text-base">
                      {item.name}
                    </h2>
                    <span
                      className={`mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold ${
                        item.available ? "text-[#15803D]" : "text-[#0D0E0D]"
                      }`}
                    >
                      {item.available ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <XCircle className="h-3 w-3" />
                      )}
                      {item.available ? "Live on menu" : "Marked Sold Out"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:shrink-0">
                  <div className="flex items-center gap-1.5">
                    <label
                      htmlFor={`price-${item.id}`}
                      className="text-xs font-semibold text-[#525252]"
                    >
                      ₱
                    </label>
                    <input
                      id={`price-${item.id}`}
                      type="text"
                      inputMode="numeric"
                      value={item.price === 0 ? "" : String(item.price)}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/[^\d]/g, "");
                        updatePrice(item.id, raw === "" ? "0" : raw);
                      }}
                      onBlur={(e) => {
                        const num = Math.max(0, Math.min(99999, Number(e.target.value) || 0));
                        updatePrice(item.id, String(num));
                      }}
                      placeholder="0"
                      className="h-11 w-24 rounded-lg border border-[#E5E5E3] bg-white px-2.5 font-mono text-base font-bold tabular-nums text-[#0D0E0D] focus:border-[#0D0E0D] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleAvailability(item.id)}
                    className={`inline-flex h-10 min-w-[116px] items-center justify-center rounded-lg px-3 text-xs font-semibold transition-colors ${
                      item.available
                        ? "bg-[#15803D] text-white hover:bg-[#166534]"
                        : "border border-[#E5E5E3] bg-white text-[#0D0E0D] hover:bg-[#0D0E0D]/5"
                    }`}
                  >
                    {item.available ? "Available" : "Sold Out"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}
    </div>
  );
}
