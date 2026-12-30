"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, Clock, Sparkles } from "lucide-react";

interface PackageMatcherProps {
  onSelectRecommendation: (businessType: string, packageLabel: string) => void;
}

type BizKey = "resort" | "cafe" | "service" | "events";
type GoalKey = "quick" | "booking" | "flagship";
type ScaleKey = "single" | "multi";

export function PackageMatcher({ onSelectRecommendation }: PackageMatcherProps) {
  const [biz, setBiz] = useState<BizKey>("resort");
  const [goal, setGoal] = useState<GoalKey>("booking");
  const [scale, setScale] = useState<ScaleKey>("single");

  const rec = useMemo(() => {
    if (scale === "multi") {
      if (biz === "cafe") {
        return {
          name: "Multi-Branch Brand Hub",
          price: "₱14,500 – ₱22,000",
          timeline: "7–12 days",
          businessType: "Cafe / Restaurant",
          contactPackage: "Full Digital Flagship (₱10,500 – ₱16,500)",
          reason:
            "Shared brand portal with branch-level menus, hours, Maps pins, and direct order routing for 2–5 locations.",
        };
      }
      return {
        name: "Multi-Villa Compound Hub",
        price: "₱16,500 – ₱24,000",
        timeline: "7–12 days",
        businessType: "Private Resort / Pool Villa",
        contactPackage: "Full Digital Flagship (₱10,500 – ₱16,500)",
        reason:
          "Multi-unit switchers, per-villa slot calendars, and compound rate calculators for 2–5 properties.",
      };
    }

    if (goal === "quick") {
      return {
        name: "Quick Launch",
        price: "₱999 – ₱1,499",
        timeline: "48 hrs",
        businessType:
          biz === "cafe"
            ? "Cafe / Restaurant"
            : biz === "resort"
              ? "Private Resort / Pool Villa"
              : "Other Local Business",
        contactPackage: "Quick Launch (₱999 – ₱1,499)",
        reason:
          "Fastest way to launch an official bio-link, QR menu, or room guidebook with zero monthly fees.",
      };
    }

    if (biz === "events") {
      return {
        name: goal === "flagship" ? "Full Digital Flagship" : "Events & Catering Quote Builder",
        price: goal === "flagship" ? "₱10,500 – ₱16,500" : "₱6,500 – ₱12,500",
        timeline: goal === "flagship" ? "7–10 days" : "5–8 days",
        businessType: "Clinic / Salon / Event Venue",
        contactPackage: "Direct Booking / Order System (₱4,999 – ₱8,500)",
        reason:
          "Instant headcount, styling, and menu add-on estimator with a clean Viber/Messenger quote slip.",
      };
    }

    if (goal === "flagship") {
      return {
        name: "Full Digital Flagship",
        price: "₱10,500 – ₱16,500",
        timeline: "7–10 days",
        businessType:
          biz === "cafe"
            ? "Cafe / Restaurant"
            : biz === "resort"
              ? "Private Resort / Pool Villa"
              : "Clinic / Salon / Event Venue",
        contactPackage: "Full Digital Flagship (₱10,500 – ₱16,500)",
        reason:
          "Multi-page flagship site, booking/order engine, guidebook or loyalty card, local SEO & 1-year .com included.",
      };
    }

    return {
      name:
        biz === "service"
          ? "Clinic, Salon, Pet & Fitness Hub"
          : "Direct Booking / Order System",
      price: biz === "service" ? "₱4,999 – ₱7,500" : "₱4,999 – ₱8,500",
      timeline: "5–7 days",
      businessType:
        biz === "cafe"
          ? "Cafe / Restaurant"
          : biz === "resort"
            ? "Private Resort / Pool Villa"
            : "Clinic / Salon / Event Venue",
      contactPackage: "Direct Booking / Order System (₱4,999 – ₱8,500)",
      reason:
        biz === "cafe"
          ? "Mobile QR menu, drink customizer, phone stock toggle & Messenger/Viber order slip."
          : "Day-Tour, Night-Swim, 22-Hr & Cottage calendar with Official Verified Booking Hub & phone controls.",
    };
  }, [biz, goal, scale]);

  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-5 sm:p-7">
      <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#15803D]">
            <Sparkles className="h-3.5 w-3.5" />
            15-Second Matcher
          </p>
          <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[#0D0E0D] sm:text-2xl">
            Find your right package in 3 taps
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {/* Step 1 */}
          <div>
            <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
              1. Business Type
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "resort", label: "Resort / Villa" },
                  { id: "cafe", label: "Cafe / Food" },
                  { id: "service", label: "Clinic / Court / Rental" },
                  { id: "events", label: "Events / RSVP" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBiz(opt.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    biz === opt.id
                      ? "border-[#0D0E0D] bg-[#0D0E0D] text-white"
                      : "border-[#E5E5E3] bg-white text-[#0D0E0D] hover:border-[#0D0E0D]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2 */}
          <div>
            <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
              2. Main Goal
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "quick", label: "Fast QR / Bio-Link" },
                  { id: "booking", label: "Direct Bookings / Orders" },
                  { id: "flagship", label: "Full Brand Flagship" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setGoal(opt.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    goal === opt.id
                      ? "border-[#0D0E0D] bg-[#0D0E0D] text-white"
                      : "border-[#E5E5E3] bg-white text-[#0D0E0D] hover:border-[#0D0E0D]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3 */}
          <div>
            <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
              3. Footprint
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "single", label: "Single Unit / Location" },
                  { id: "multi", label: "Multi-Unit / Multi-Branch (2–5)" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScale(opt.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    scale === opt.id
                      ? "border-[#0D0E0D] bg-[#0D0E0D] text-white"
                      : "border-[#E5E5E3] bg-white text-[#0D0E0D] hover:border-[#0D0E0D]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Recommendation Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#15803D]/30 bg-white p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#F0FDF4] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
                Recommended Fit
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#525252]">
                <Clock className="h-3 w-3" />
                {rec.timeline}
              </span>
            </div>

            <h4 className="mt-3 font-display text-xl font-bold text-[#0D0E0D]">
              {rec.name}
            </h4>
            <p className="mt-1 whitespace-nowrap font-mono text-2xl font-semibold text-[#15803D]">
              {rec.price}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#525252]">
              {rec.reason}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onSelectRecommendation(rec.businessType, rec.contactPackage)
            }
            className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            <span>Request Preview for This Setup</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
