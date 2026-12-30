"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { DirectmarkLogo } from "@/components/ui/DirectmarkLogo";
import { VERIFIED_DIRECTORY_LISTINGS } from "@/lib/mockData";
import { STUDIO_CONFIG } from "@/src/config/studio";

const CITY_FILTERS = [
  "All",
  "Lipa City",
  "Tagaytay",
  "Laiya",
  "Pansol / Los Baños",
  "Santo Tomas",
] as const;

const CATEGORY_FILTERS = [
  "All",
  "Resorts & Villas",
  "Cafes & Food",
  "Sports Courts",
  "Rentals & Services",
] as const;

export function VerifiedDirectoryApp() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState<(typeof CITY_FILTERS)[number]>("All");
  const [category, setCategory] =
    useState<(typeof CATEGORY_FILTERS)[number]>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VERIFIED_DIRECTORY_LISTINGS.filter((item) => {
      const matchesCity = city === "All" || item.city === city;
      const matchesCat = category === "All" || item.category === category;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchesCity && matchesCat && matchesQuery;
    });
  }, [query, city, category]);

  return (
    <div className="min-h-screen bg-white text-[#0D0E0D]">
      <header className="sticky top-0 z-30 border-b border-[#E5E5E3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Directmark Studio Home">
            <DirectmarkLogo variant="light" size="sm" />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden items-center gap-1 text-xs font-medium text-[#525252] hover:text-[#0D0E0D] sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Studio Home</span>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#15803D] px-4 text-xs font-semibold text-white hover:bg-[#166534] sm:px-5"
            >
              Get Verified
            </Link>
          </div>
        </div>
      </header>

      <section className="border-b border-[#E5E5E3] bg-[#F9F9F8] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            0%-Commission Direct Index
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0D0E0D] sm:text-5xl">
            Directmark Verified Directory
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#525252] sm:text-base">
            Look up authentic, verified business links built by Directmark Studio so you can book and order direct — avoiding cloned or imposter Facebook pages. We never act as a middleman or charge booking commissions.
          </p>

          {/* Search bar */}
          <div className="relative mt-7 max-w-xl">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search business name, city, or category (e.g., Casa Verde, Lipa)..."
              className="h-12 w-full rounded-full border border-[#E5E5E3] bg-white pl-11 pr-5 text-sm text-[#0D0E0D] placeholder:text-[#737373] focus:border-[#0D0E0D] focus:outline-none"
            />
          </div>

          {/* City & Category Filters */}
          <div className="mt-6 space-y-3">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
              <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                City:
              </span>
              {CITY_FILTERS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCity(c)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    city === c
                      ? "border-[#0D0E0D] bg-[#0D0E0D] text-white"
                      : "border-[#E5E5E3] bg-white text-[#525252] hover:border-[#0D0E0D] hover:text-[#0D0E0D]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
              <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                Category:
              </span>
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    category === cat
                      ? "border-[#15803D] bg-[#15803D] text-white"
                      : "border-[#E5E5E3] bg-white text-[#525252] hover:border-[#15803D] hover:text-[#0D0E0D]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between text-xs text-[#525252]">
          <span>
            Showing <strong className="text-[#0D0E0D]">{filtered.length}</strong>{" "}
            {filtered.length === 1 ? "listing" : "listings"}
          </span>
          {(city !== "All" || category !== "All" || query.trim()) && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCity("All");
                setCategory("All");
              }}
              className="font-semibold text-[#15803D] hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-10 text-center">
            <p className="font-display text-base font-bold text-[#0D0E0D]">
              No matching verified listings yet
            </p>
            <p className="mt-1 text-xs text-[#525252]">
              If you&apos;re checking a page not listed here, verify their official links directly via Google Maps before sending any deposit.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const isShowcase = item.status === "Concept Showcase";
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 ${
                    isShowcase
                      ? "border-[#E5E5E3] bg-white"
                      : "border-[#15803D]/30 bg-[#F0FDF4]/50"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                          isShowcase
                            ? "border border-[#15803D]/25 bg-[#F0FDF4] text-[#15803D]"
                            : "bg-[#0D0E0D] text-white"
                        }`}
                      >
                        {isShowcase ? (
                          <ShieldCheck className="h-3 w-3" />
                        ) : (
                          <Sparkles className="h-3 w-3 text-[#4ADE80]" />
                        )}
                        {item.status}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#525252]">
                        <MapPin className="h-3 w-3 text-[#15803D]" />
                        {item.city}
                      </span>
                    </div>

                    <p className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                      {item.category}
                    </p>
                    <h2 className="mt-0.5 font-display text-lg font-bold text-[#0D0E0D]">
                      {item.name}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#525252]">
                      {item.summary}
                    </p>
                  </div>

                  <Link
                    href={item.href}
                    className={`mt-6 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition-colors ${
                      isShowcase
                        ? "bg-[#15803D] text-white hover:bg-[#166534]"
                        : "border border-[#0D0E0D] bg-white text-[#0D0E0D] hover:bg-[#F9F9F8]"
                    }`}
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <footer className="border-t border-[#E5E5E3] bg-[#F9F9F8] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-xs text-[#525252] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © 2026 {STUDIO_CONFIG.name}. Pre-launch concept showcases are fictional demonstrations only.
          </p>
          <div className="flex gap-5 font-semibold text-[#0D0E0D]">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
