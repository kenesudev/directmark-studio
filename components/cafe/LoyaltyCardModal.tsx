"use client";

import React, { useState, useEffect } from "react";
import { Award, Check, Gift, Plus, Search, X } from "lucide-react";
import { loadLoyaltyProfiles, saveLoyaltyProfiles } from "@/lib/storage";
import { LoyaltyProfile } from "@/lib/types";
import { normalizePhone } from "@/lib/utils";

interface LoyaltyCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (msg: string) => void;
  onStampsChanged?: (stamps: number) => void;
}

export function LoyaltyCardModal({
  isOpen,
  onClose,
  onNotify,
  onStampsChanged,
}: LoyaltyCardModalProps) {
  const [profiles, setProfiles] = useState<LoyaltyProfile[]>([]);
  const [phoneInput, setPhoneInput] = useState("0917-555-0192");
  const [activePhone, setActivePhone] = useState("09175550192");

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) setProfiles(loadLoyaltyProfiles());
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const current =
    profiles.find((p) => normalizePhone(p.phone) === activePhone) ?? {
      phone: activePhone || "09175550192",
      customerName: "Guest Member",
      stamps: 1,
      totalRedeemed: 0,
    };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = normalizePhone(phoneInput);
    if (cleaned.length < 7) return;
    setActivePhone(cleaned);
    const exists = profiles.some((p) => normalizePhone(p.phone) === cleaned);
    if (!exists) {
      const next = [
        ...profiles,
        {
          phone: cleaned,
          customerName: "New Roastery Member",
          stamps: 1,
          totalRedeemed: 0,
        },
      ];
      setProfiles(next);
      saveLoyaltyProfiles(next);
      onNotify("Created a new no-app loyalty card with 1 welcome stamp!");
    }
  };

  const handleAddStamp = () => {
    const cleaned = normalizePhone(current.phone);
    let updated: LoyaltyProfile[];
    const exists = profiles.some((p) => normalizePhone(p.phone) === cleaned);
    const isFreeNow = current.stamps + 1 >= 8;

    if (exists) {
      updated = profiles.map((p) =>
        normalizePhone(p.phone) === cleaned
          ? { ...p, stamps: Math.min(8, p.stamps + 1) }
          : p
      );
    } else {
      updated = [
        ...profiles,
        { ...current, stamps: Math.min(8, current.stamps + 1) },
      ];
    }
    setProfiles(updated);
    saveLoyaltyProfiles(updated);
    const updatedTarget = updated.find((p) => normalizePhone(p.phone) === cleaned);
    if (updatedTarget) onStampsChanged?.(updatedTarget.stamps);
    onNotify(
      isFreeNow
        ? "8/8 stamps complete! Free 9th handcrafted drink unlocked."
        : "Demo stamp added to your card."
    );
  };

  const handleRedeem = () => {
    const cleaned = normalizePhone(current.phone);
    const updated = profiles.map((p) =>
      normalizePhone(p.phone) === cleaned
        ? { ...p, stamps: 0, totalRedeemed: p.totalRedeemed + 1 }
        : p
    );
    setProfiles(updated);
    saveLoyaltyProfiles(updated);
    onStampsChanged?.(0);
    onNotify("Free drink redeemed! Card reset to 0/8 for your next round.");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#111827]/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md overflow-hidden rounded-t-2xl border border-[#E5E7EB] bg-white sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#3F6212]">
              No-App Retention Tool
            </p>
            <h2 className="font-display text-lg font-bold text-[#111827]">
              Digital Loyalty Stamp Card
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#FAFAF9] text-[#4B5563]"
            aria-label="Close loyalty card"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 p-5">
          <form onSubmit={handleLookup} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="tel"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="0917-555-0192"
                className="h-11 w-full rounded-lg border border-[#E5E7EB] bg-[#FAFAF9] pl-9 pr-3 text-xs font-medium text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-11 rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-xs font-semibold text-[#111827] hover:bg-[#FAFAF9]"
            >
              Lookup
            </button>
          </form>

          {/* Editorial Stamp Card */}
          <div className="rounded-xl border border-[#15803D]/30 bg-[#F9F9F8] p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display text-base font-bold text-[#0D0E0D]">
                  {current.customerName}
                </p>
                <p className="text-xs text-[#525252]">
                  Mobile ID: {current.phone}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#15803D] px-2.5 py-1 font-mono text-xs font-bold text-white">
                <Award className="h-3.5 w-3.5" />
                {current.stamps}/8
              </span>
            </div>

            <div className="mt-5 grid grid-cols-4 gap-2.5">
              {Array.from({ length: 8 }, (_, idx) => {
                const filled = idx < current.stamps;
                return (
                  <div
                    key={idx}
                    className={`flex aspect-square items-center justify-center rounded-full border font-mono text-xs font-bold transition-colors ${
                      filled
                        ? "border-[#15803D] bg-[#15803D] text-white"
                        : "border-dashed border-[#A3A3A3] bg-white text-[#737373]"
                    }`}
                  >
                    {filled ? <Check className="h-4 w-4" /> : idx + 1}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#E5E7EB] pt-3 text-xs">
              <span className="font-medium text-[#4B5563]">
                {current.stamps >= 8
                  ? "Free 9th handcrafted drink ready!"
                  : `${8 - current.stamps} more stamp${
                      8 - current.stamps === 1 ? "" : "s"
                    } until your free drink`}
              </span>
              <span className="text-[11px] font-semibold text-[#3F6212]">
                Redeemed: {current.totalRedeemed}
              </span>
            </div>
          </div>

          <div className="flex gap-2.5">
            {current.stamps >= 8 ? (
              <button
                type="button"
                onClick={handleRedeem}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#15803D] text-xs font-semibold text-white hover:bg-[#166534]"
              >
                <Gift className="h-4 w-4" />
                <span>Redeem Free 9th Drink</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleAddStamp}
                className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0D0E0D] text-xs font-semibold text-white hover:bg-[#1F201F]"
              >
                <Plus className="h-4 w-4" />
                <span>Add +1 Demo Stamp</span>
              </button>
            )}
          </div>

          <p className="text-center text-[11px] text-[#4B5563]">
            Customers never lose paper cards or install an app. Everything is indexed by mobile number — zero third-party fees.
          </p>
        </div>
      </div>
    </div>
  );
}
