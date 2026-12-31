"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { DirectmarkLogo } from "@/components/ui/DirectmarkLogo";
import { VERIFIED_DIRECTORY_LISTINGS } from "@/lib/mockData";
import { STUDIO_CONFIG } from "@/src/config/studio";

type CheckKey = "domain" | "accountName" | "pricing" | "pageAge" | "registry";

const AUDIT_ITEMS: {
  key: CheckKey;
  num: string;
  title: string;
  question: string;
  hint: string;
  points: number;
}[] = [
  {
    key: "domain",
    num: "01",
    title: "Official Website Domain",
    question: "Does the page link to an official website from Google Maps or its pinned bio?",
    hint: "Be cautious of pages that refuse to share an official site or only DM random links.",
    points: 20,
  },
  {
    key: "accountName",
    num: "02",
    title: "Payment Account Name Match",
    question: "Does the payment account name match the registered business or owner listed officially?",
    hint: "Imposters often say “secretary’s account” or give unrelated personal names.",
    points: 25,
  },
  {
    key: "pricing",
    num: "03",
    title: "Realistic Pricing & Zero Rush Pressure",
    question: "Are the rates realistic (no sudden “50% off today only — pay in full now” promos)?",
    hint: "Urgent flash promos on peak holidays are the #1 cloned-page scam script.",
    points: 20,
  },
  {
    key: "pageAge",
    num: "04",
    title: "Page Age & Transparency History",
    question: "In Facebook Page Transparency, is the page established with consistent history?",
    hint: "Pages created days ago using newly uploaded photos or bought badges are high risk.",
    points: 15,
  },
  {
    key: "registry",
    num: "05",
    title: "Direct Registry or Google Maps Phone Check",
    question: "Did you confirm their official listing in /verified or call the phone number pinned on Google Maps?",
    hint: "A 10-second lookup stops almost every fake staycation deposit scam.",
    points: 20,
  },
];

export function VerifyScamCheckerApp() {
  const [lookup, setLookup] = useState("");
  const [checks, setChecks] = useState<Record<CheckKey, "yes" | "no" | "unsure">>({
    domain: "unsure",
    accountName: "unsure",
    pricing: "unsure",
    pageAge: "unsure",
    registry: "unsure",
  });

  const registryMatches = useMemo(() => {
    const q = lookup.trim().toLowerCase();
    if (!q) return [];
    return VERIFIED_DIRECTORY_LISTINGS.filter(
      (item) =>
        item.status === "Concept Showcase" &&
        (item.name.toLowerCase().includes(q) ||
          item.city.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q))
    );
  }, [lookup]);

  const score = useMemo(() => {
    return AUDIT_ITEMS.reduce((sum, item) => {
      const val = checks[item.key];
      if (val === "yes") return sum + item.points;
      if (val === "unsure") return sum + Math.round(item.points * 0.4);
      return sum;
    }, 0);
  }, [checks]);

  const answeredCount = useMemo(
    () => Object.values(checks).filter((v) => v !== "unsure").length,
    [checks]
  );

  const verdict = useMemo(() => {
    if (score >= 80) {
      return {
        label: "Low Risk",
        tone: "border-[#15803D] bg-[#F0FDF4] text-[#15803D]",
        badgeBg: "bg-[#15803D] text-white",
        icon: ShieldCheck,
        summary:
          "Strong official signals. Still double-check the exact recipient name and booking reference before sending any deposit.",
      };
    }
    if (score >= 50) {
      return {
        label: "Caution",
        tone: "border-[#0D0E0D] bg-[#F9F9F8] text-[#0D0E0D]",
        badgeBg: "bg-[#0D0E0D] text-white",
        icon: AlertTriangle,
        summary:
          "Missing one or more key verification signals. Call the number pinned on Google Maps directly before transferring money.",
      };
    }
    return {
      label: "High Risk",
      tone: "border-[#B91C1C]/40 bg-[#FEF2F2] text-[#B91C1C]",
      badgeBg: "bg-[#B91C1C] text-white",
      icon: ShieldAlert,
      summary:
        "Pause before paying. Several common scam indicators are present — confirm in person or check our verified directory first.",
    };
  }, [score]);

  const VerdictIcon = verdict.icon;

  const handleReset = () => {
    setChecks({
      domain: "unsure",
      accountName: "unsure",
      pricing: "unsure",
      pageAge: "unsure",
      registry: "unsure",
    });
    setLookup("");
  };

  return (
    <div className="min-h-screen bg-white text-[#0D0E0D]">
      <header className="sticky top-0 z-30 border-b border-[#E5E5E3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" aria-label="Directmark Studio Home" className="shrink-0">
            <DirectmarkLogo variant="light" size="sm" />
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/verified"
              className="hidden min-h-[40px] items-center gap-1.5 rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-3.5 text-xs font-semibold text-[#0D0E0D] hover:border-[#0D0E0D] sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Directory</span>
            </Link>
            <Link
              href="/start"
              className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#15803D] px-3.5 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#166534] active:scale-[0.98] sm:px-4"
            >
              Get Verified
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            30-Second Anti-Scam Audit
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0D0E0D] sm:text-5xl">
            Check Before You Pay
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
            Before sending a reservation deposit to a resort, villa, or tour page on Facebook, run this 5-point risk check and search our verified registry.
          </p>
        </div>

        {/* Step 0: Direct Registry Lookup */}
        <section className="mt-8 rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-5 sm:p-6">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#15803D]">
            Instant Registry Lookup
          </p>
          <div className="relative mt-2.5">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]" />
            <input
              type="search"
              value={lookup}
              onChange={(e) => setLookup(e.target.value)}
              placeholder="Type a business name or city (e.g., Casa Verde, Lipa)..."
              className="h-12 w-full rounded-full border border-[#E5E5E3] bg-white pl-11 pr-5 text-base text-[#0D0E0D] placeholder:text-[#737373] focus:border-[#0D0E0D] focus:outline-none sm:text-sm"
            />
          </div>

          {lookup.trim() !== "" && (
            <div className="mt-3">
              {registryMatches.length > 0 ? (
                <div className="space-y-2">
                  {registryMatches.map((m) => (
                    <div
                      key={m.id}
                      className="flex flex-col justify-between gap-2 rounded-xl border border-[#15803D]/25 bg-white p-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <p className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#0D0E0D]">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" />
                          <span>{m.name}</span>
                        </p>
                        <p className="text-xs text-[#525252]">
                          {m.city} · {m.category} · {m.status}
                        </p>
                      </div>
                      <Link
                        href={m.href}
                        className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#15803D] px-4 text-xs font-semibold text-white hover:bg-[#166534]"
                      >
                        Open Official Link →
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-[#E5E5E3] bg-white p-3.5 text-xs text-[#525252]">
                  Not found in the Directmark Verified Registry yet. Complete the 5-point audit below and verify directly via Google Maps before transferring funds.
                </p>
              )}
            </div>
          )}
        </section>

        {/* Main 5-Point Audit + Live Scorecard */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3.5 lg:col-span-7">
            {AUDIT_ITEMS.map((item) => {
              const current = checks[item.key];
              return (
                <div
                  key={item.key}
                  className="rounded-2xl border border-[#E5E5E3] bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[10px] font-bold text-[#15803D]">
                        CHECK {item.num} · {item.points} PTS
                      </span>
                      <h2 className="mt-0.5 font-display text-base font-bold text-[#0D0E0D]">
                        {item.title}
                      </h2>
                    </div>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0D0E0D]">
                    {item.question}
                  </p>
                  <p className="mt-1 text-xs text-[#525252]">{item.hint}</p>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: "yes", label: "Yes, Verified" },
                        { id: "unsure", label: "Not Sure" },
                        { id: "no", label: "No / Red Flag" },
                      ] as const
                    ).map((opt) => {
                      const active = current === opt.id;
                      const activeCls =
                        opt.id === "yes"
                          ? "border-[#15803D] bg-[#15803D] text-white"
                          : opt.id === "no"
                            ? "border-[#B91C1C] bg-[#B91C1C] text-white"
                            : "border-[#0D0E0D] bg-[#0D0E0D] text-white";
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setChecks((prev) => ({ ...prev, [item.key]: opt.id }))
                          }
                          className={`min-h-[44px] rounded-xl border px-2 text-xs font-semibold transition-all duration-150 ease-editorial active:scale-[0.98] ${
                            active
                              ? activeCls
                              : "border-[#E5E5E3] bg-[#F9F9F8] text-[#0D0E0D] hover:border-[#0D0E0D]"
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

          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-4">
              <div className={`rounded-2xl border p-6 ${verdict.tone}`}>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${verdict.badgeBg}`}
                  >
                    <VerdictIcon className="h-3.5 w-3.5" />
                    {verdict.label}
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums opacity-80">
                    {answeredCount}/5 checked
                  </span>
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="font-mono text-5xl font-bold tabular-nums tracking-tight">
                    {score}
                  </span>
                  <span className="font-mono text-sm font-semibold opacity-75">
                    / 100 Trust Score
                  </span>
                </div>

                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-black/10">
                  <div
                    className="h-full rounded-full bg-current transition-all duration-200 ease-editorial"
                    style={{ width: `${score}%` }}
                  />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#0D0E0D]">
                  {verdict.summary}
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#525252] hover:text-[#0D0E0D] hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Audit</span>
                </button>
              </div>

              <div className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#15803D]">
                  For Legitimate Owners
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#0D0E0D]">
                  Protect your guests from fake pages
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525252]">
                  Get listed in Directmark Verified (free with every studio build, or ₱499/yr standalone) with an official channels lock guests can trust.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/verified"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0D0E0D] px-5 text-xs font-semibold text-white hover:bg-[#1F201F]"
                  >
                    <span>Browse Verified Directory</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/start"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-5 text-xs font-semibold text-[#0D0E0D] hover:bg-white/70"
                  >
                    <span>Get Verified for Your Business</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#E5E5E3] bg-[#F9F9F8] py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-4 text-xs text-[#525252] sm:flex-row sm:items-center sm:px-6">
          <p>© 2026 {STUDIO_CONFIG.name}. Always verify payment details independently.</p>
          <div className="flex gap-5 font-semibold text-[#0D0E0D]">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/verified" className="hover:underline">Directory</Link>
            <Link href="/start" className="hover:underline">Start</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
