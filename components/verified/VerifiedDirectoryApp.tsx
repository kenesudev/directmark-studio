"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Download,
  LocateFixed,
  MapPin,
  Navigation,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { DirectmarkLogo } from "@/components/ui/DirectmarkLogo";
import { Toast } from "@/components/ui/Toast";
import {
  GeoPoint,
  buildGoogleMapsDirectionsUrl,
  buildWazeNavigateUrl,
  formatDistanceSummary,
  requestUserLocation,
} from "@/lib/geo";
import { VERIFIED_DIRECTORY_LISTINGS } from "@/lib/mockData";
import { copyToClipboard } from "@/lib/utils";
import { STUDIO_CONFIG } from "@/src/config/studio";
import {
  DEFAULT_ORIGIN_CITY_ID,
  PH_CITIES,
  getPhCityById,
} from "@/src/data/phCities";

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
  "Accredited Tours & Vans",
  "Rentals & Services",
] as const;

const ANTI_SCAM_CHECKS = [
  {
    num: "01",
    title: "Check the Official Website Link",
    desc: "Legitimate resorts link their own official booking hub from Google Maps and pinned bios — not random comment links.",
  },
  {
    num: "02",
    title: "Verify Page History & Creation Date",
    desc: "On Facebook, open Page Transparency. Brand-new pages created days before holidays with stolen photos are high risk.",
  },
  {
    num: "03",
    title: "Match the Registered Account Name",
    desc: "Always confirm the exact registered business or owner account name shown on the official hub before transferring any deposit.",
  },
  {
    num: "04",
    title: "Beware Too-Good-to-Be-True Peak Promos",
    desc: "Urgent “50% off today only — send full payment now” messages during Holy Week or summer weekends are classic scam scripts.",
  },
  {
    num: "05",
    title: "Call the Google Maps Landline or Mobile",
    desc: "Cross-check the contact number pinned on Google Maps Reviews against the person messaging you before paying.",
  },
];

const SEAL_SVG_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="64" viewBox="0 0 260 64" fill="none">
  <rect x="1" y="1" width="258" height="62" rx="31" fill="#FFFFFF" stroke="#E5E5E3" stroke-width="2"/>
  <rect x="10" y="10" width="44" height="44" rx="22" fill="#0D0E0D"/>
  <g transform="translate(17, 19) scale(0.52)">
    <polygon points="3,9 8,4 25,21 25,27 8,44 3,39 18,24" fill="#FFFFFF"/>
    <polygon points="20,9 25,4 42,21 42,27 25,44 20,39 35,24" fill="#FFFFFF"/>
    <rect x="48" y="19.5" width="9" height="9" fill="#15803D"/>
  </g>
  <text x="66" y="29" fill="#15803D" font-family="ui-monospace, monospace" font-size="10" font-weight="700" letter-spacing="1.2">VERIFIED OFFICIAL</text>
  <text x="66" y="46" fill="#0D0E0D" font-family="system-ui, sans-serif" font-size="14" font-weight="700">Verified by Directmark</text>
</svg>`;

export function VerifiedDirectoryApp() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState<(typeof CITY_FILTERS)[number]>("All");
  const [category, setCategory] =
    useState<(typeof CATEGORY_FILTERS)[number]>("All");
  const [selectedOriginId, setSelectedOriginId] = useState(DEFAULT_ORIGIN_CITY_ID);
  const [gpsPoint, setGpsPoint] = useState<GeoPoint | null>(null);
  const [locating, setLocating] = useState(false);
  const [sortByDistance, setSortByDistance] = useState(true);
  const [locationNote, setLocationNote] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const activeOrigin = useMemo(() => {
    if (gpsPoint) return { point: gpsPoint, label: "your location" };
    const originCity = getPhCityById(selectedOriginId);
    return {
      point: { lat: originCity.lat, lng: originCity.lng, label: originCity.name },
      label: originCity.name,
    };
  }, [gpsPoint, selectedOriginId]);

  const handleUseMyLocation = async () => {
    if (locating) return;
    setLocating(true);
    setLocationNote(null);
    try {
      const point = await requestUserLocation();
      setGpsPoint(point);
      setSortByDistance(true);
      setLocationNote("Sorted nearest to your current GPS location (₱0 browser geolocation).");
      setToast("Near Me sorting enabled ✓");
    } catch (err) {
      setLocationNote(
        err instanceof Error
          ? err.message
          : "Could not access GPS. Select your city below."
      );
    } finally {
      setLocating(false);
    }
  };

  const filteredWithDistance = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = VERIFIED_DIRECTORY_LISTINGS.filter((item) => {
      const matchesCity = city === "All" || item.city === city;
      const matchesCat = category === "All" || item.category === category;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchesCity && matchesCat && matchesQuery;
    }).map((item) => ({
      item,
      distance: formatDistanceSummary(
        activeOrigin.point,
        { lat: item.lat, lng: item.lng },
        activeOrigin.label
      ),
    }));

    if (sortByDistance) {
      matched.sort((a, b) => a.distance.roadKm - b.distance.roadKm);
    }
    return matched;
  }, [query, city, category, activeOrigin, sortByDistance]);

  const handleCopySnippet = async () => {
    const snippet = `<a href="/verified" target="_blank" rel="noopener noreferrer" aria-label="Verified by Directmark Studio">\n${SEAL_SVG_MARKUP}\n</a>`;
    const ok = await copyToClipboard(snippet);
    if (ok) setToast("Embeddable Verified badge snippet copied ✓");
  };

  const handleDownloadSvg = () => {
    const blob = new Blob([SEAL_SVG_MARKUP], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "verified-by-directmark.svg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setToast("Downloaded verified-by-directmark.svg ✓");
  };

  return (
    <div className="min-h-screen bg-white text-[#0D0E0D]">
      <Toast message={toast} onClose={() => setToast(null)} />

      <header className="sticky top-0 z-30 border-b border-[#E5E5E3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Directmark Studio Home" className="shrink-0">
            <DirectmarkLogo variant="light" size="sm" />
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/verify"
              className="hidden min-h-[40px] items-center gap-1.5 rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-xs font-semibold text-[#0D0E0D] transition-colors hover:border-[#15803D] sm:inline-flex sm:px-4"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" />
              <span className="whitespace-nowrap">Scam Checker</span>
            </Link>
            <Link
              href="/"
              className="hidden items-center gap-1 text-xs font-medium text-[#525252] hover:text-[#0D0E0D] md:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Studio Home</span>
            </Link>
            <Link
              href="/start"
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#15803D] px-4 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#166534] active:scale-[0.98] sm:px-5"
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

          {/* Search + Opt-in Near Me Controls */}
          <div className="mt-7 grid grid-cols-1 gap-3 lg:grid-cols-12">
            <div className="relative lg:col-span-6">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search business name, city, or category..."
                className="h-12 w-full rounded-full border border-[#E5E5E3] bg-white pl-11 pr-5 text-base text-[#0D0E0D] placeholder:text-[#737373] focus:border-[#0D0E0D] focus:outline-none sm:text-sm"
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row lg:col-span-6">
              <button
                type="button"
                onClick={handleUseMyLocation}
                disabled={locating}
                className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-5 text-xs font-semibold transition-all duration-150 ease-editorial active:scale-[0.98] ${
                  gpsPoint
                    ? "border-[#15803D] bg-[#F0FDF4] text-[#15803D]"
                    : "border-[#0D0E0D] bg-[#0D0E0D] text-white hover:bg-[#1F201F]"
                }`}
              >
                <LocateFixed className="h-4 w-4" />
                <span>
                  {locating
                    ? "Locating..."
                    : gpsPoint
                      ? "Using My Location ✓"
                      : "Use My Location"}
                </span>
              </button>

              <div className="relative flex-1 min-w-0">
                <label htmlFor="origin-city" className="sr-only">
                  Select Origin City
                </label>
                <select
                  id="origin-city"
                  value={selectedOriginId}
                  onChange={(e) => {
                    setSelectedOriginId(e.target.value);
                    setGpsPoint(null);
                    setSortByDistance(true);
                    setLocationNote(null);
                  }}
                  className="h-12 w-full rounded-full border border-[#E5E5E3] bg-white px-4 text-base font-medium text-[#0D0E0D] focus:border-[#0D0E0D] focus:outline-none sm:text-xs"
                >
                  {PH_CITIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      From: {c.name} ({c.province})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {locationNote && (
            <p className="mt-2.5 text-xs font-medium text-[#15803D]">{locationNote}</p>
          )}

          {/* City & Category Filters */}
          <div className="mt-6 space-y-3">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                City:
              </span>
              {CITY_FILTERS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCity(c)}
                  className={`min-h-[38px] shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    city === c
                      ? "border-[#0D0E0D] bg-[#0D0E0D] text-white"
                      : "border-[#E5E5E3] bg-white text-[#525252] hover:border-[#0D0E0D] hover:text-[#0D0E0D]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                Category:
              </span>
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[38px] shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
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

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#525252]">
            <span>
              Showing{" "}
              <strong className="font-mono tabular-nums text-[#0D0E0D]">
                {filteredWithDistance.length}
              </strong>{" "}
              {filteredWithDistance.length === 1 ? "listing" : "listings"} ·{" "}
              {sortByDistance ? `Nearest to ${activeOrigin.label}` : "Default order"}
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setSortByDistance((v) => !v)}
                className="font-semibold text-[#0D0E0D] hover:text-[#15803D] hover:underline"
              >
                {sortByDistance ? "Sorted by Distance ✓" : "Sort Nearest First"}
              </button>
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
          </div>

          {filteredWithDistance.length === 0 ? (
            <div className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-10 text-center">
              <p className="font-display text-base font-bold text-[#0D0E0D]">
                No matching verified listings yet
              </p>
              <p className="mt-1 text-xs text-[#525252]">
                If you&apos;re checking a page not listed here, run our{" "}
                <Link href="/verify" className="font-semibold text-[#15803D] underline">
                  30-second scam checker (/verify)
                </Link>{" "}
                before sending any deposit.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredWithDistance.map(({ item, distance }) => {
                const isShowcase = item.status === "Concept Showcase";
                const mapsUrl = buildGoogleMapsDirectionsUrl(
                  { lat: item.lat, lng: item.lng },
                  activeOrigin.point
                );
                const wazeUrl = buildWazeNavigateUrl({
                  lat: item.lat,
                  lng: item.lng,
                });

                return (
                  <article
                    key={item.id}
                    className={`flex h-full min-w-0 flex-col rounded-2xl border p-6 ${
                      isShowcase
                        ? "border-[#E5E5E3] bg-white"
                        : "border-[#15803D]/30 bg-[#F0FDF4]/50"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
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

                      {/* Estimated Distance & Drive Time (₱0 Haversine + Deep Links) */}
                      <div className="mt-3.5 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 py-2 text-[11px]">
                        <p className="font-mono font-semibold tabular-nums text-[#0D0E0D]">
                          {distance.text}
                        </p>
                        <div className="mt-1 flex items-center gap-3 text-[10px] font-semibold text-[#15803D]">
                          <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:underline"
                          >
                            <Navigation className="h-3 w-3" />
                            Google Maps
                          </a>
                          <a
                            href={wazeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            Waze ↗
                          </a>
                        </div>
                      </div>
                    </div>

                    <Link
                      href={item.href}
                      className={`mt-auto inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full pt-0 text-xs font-semibold transition-all duration-150 ease-editorial active:scale-[0.98] ${
                        isShowcase
                          ? "mt-5 bg-[#15803D] text-white hover:bg-[#166534]"
                          : "mt-5 border border-[#0D0E0D] bg-white text-[#0D0E0D] hover:bg-[#F9F9F8]"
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
        </section>

        {/* Brand-Safe Listing Monetization CTA Bar */}
        <section className="rounded-2xl border border-[#0D0E0D] bg-[#0D0E0D] p-6 text-white sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4ADE80]">
                Directmark Verified Ecosystem
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em]">
                List or Verify Your Business →
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/15 bg-white/[0.04] p-3.5">
                  <p className="font-mono text-xs font-bold text-[#4ADE80]">
                    ₱0 · Included Free
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white">
                    Directmark Studio Clients
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/65">
                    Permanent /verified record + anti-scam badge.
                  </p>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/[0.04] p-3.5">
                  <p className="font-mono text-xs font-bold text-white">
                    ₱499 / yr
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white">
                    Standalone Verified Listing
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/65">
                    Registry entry, channels lock &amp; location link.
                  </p>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/[0.04] p-3.5">
                  <p className="font-mono text-xs font-bold text-white">
                    +₱499 / mo
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white">
                    Featured “Near Me” Spotlight
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/65">
                    Capped priority slot per city &amp; category.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
              <Link
                href="/start"
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#15803D] px-6 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#166534] active:scale-[0.98]"
              >
                <span>Start 60-Second Intake</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/verify"
                className="inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/5 px-6 text-xs font-semibold text-white hover:bg-white/10"
              >
                <ShieldCheck className="h-4 w-4 text-[#4ADE80]" />
                <span>Run Scam Checker</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-6 sm:p-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Verify Before You Pay
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D0E0D] sm:text-3xl">
              How to spot a fake resort page in 15 seconds
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525252]">
              Run through these 5 quick checks before sending any staycation or private villa reservation deposit in Batangas, Tagaytay, or Laguna.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {ANTI_SCAM_CHECKS.map((chk) => (
              <div
                key={chk.num}
                className="rounded-xl border border-[#E5E5E3] bg-white p-4"
              >
                <span className="font-mono text-xs font-bold text-[#15803D]">
                  {chk.num}
                </span>
                <h3 className="mt-1.5 font-display text-sm font-bold leading-snug text-[#0D0E0D]">
                  {chk.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525252]">
                  {chk.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[#0D0E0D] bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#15803D]">
                For Verified Business Owners
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D0E0D]">
                &ldquo;Verified by Directmark&rdquo; Embeddable Seal
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                Every client site built by Directmark Studio receives a clean vector verification badge to pin on websites, Facebook cover photos, and printable QR flyers — linking guests straight back to your verified registry record.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopySnippet}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0D0E0D] px-5 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#1F201F] active:scale-[0.98]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Badge Snippet</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-5 text-xs font-semibold text-[#0D0E0D] transition-all duration-150 ease-editorial hover:bg-[#F9F9F8] active:scale-[0.98]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download SVG Seal</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-6 lg:col-span-5">
              <div
                className="max-w-full"
                dangerouslySetInnerHTML={{ __html: SEAL_SVG_MARKUP }}
              />
              <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[#525252]">
                Crisp Vector SVG · Light &amp; Print Ready
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E5E3] bg-[#F9F9F8] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-xs text-[#525252] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © 2026 {STUDIO_CONFIG.name}. Pre-launch concept showcases are fictional demonstrations only.
          </p>
          <div className="flex flex-wrap gap-5 font-semibold text-[#0D0E0D]">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/verify" className="hover:underline">Scam Checker</Link>
            <Link href="/start" className="hover:underline">Get Started</Link>
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
