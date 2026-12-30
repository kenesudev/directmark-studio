"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CornerPixelMotif } from "@/components/ui/CornerPixelMotif";
import { DirectmarkLogo } from "@/components/ui/DirectmarkLogo";
import { Toast } from "@/components/ui/Toast";
import {
  BRAND_CONTACT,
  FOUNDING_PARTNER_SLOTS,
  STUDIO_FAQS,
  STUDIO_PRICING_TIERS,
  STUDIO_SOLUTIONS,
  WHO_WE_BUILD_FOR,
} from "@/lib/mockData";
import { buildMessengerUrl, buildViberUrl, copyToClipboard } from "@/lib/utils";

export function DirectmarkLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [toast, setToast] = useState<string | null>(null);

  // Newsletter state (RA 10173 unchecked by default)
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterDone, setNewsletterDone] = useState(false);

  // Inquiry form state (RA 10173 minimized fields)
  const [bizName, setBizName] = useState("");
  const [bizType, setBizType] = useState("Private Resort / Pool Villa");
  const [socialLink, setSocialLink] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [pkgInterest, setPkgInterest] = useState("Direct Booking / Order System (₱4,999 – ₱8,500)");
  const [message, setMessage] = useState("");
  const [inquirySent, setInquirySent] = useState(false);

  const selectPackageAndScroll = (pkgLabel: string) => {
    setPkgInterest(pkgLabel);
    setInquirySent(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterConsent) return;
    setNewsletterDone(true);
    setNewsletterEmail("");
    setNewsletterConsent(false);
    setToast("Subscribed to Direct Notes. Thank you!");
  };

  const inquirySummary = `Hi Directmark Studio! I'd like to request a free preview for ${
    bizName || "[My Business]"
  }.

Business Type: ${bizType}
FB / IG / Listing Link: ${socialLink || "To be shared"}
Best Contact: ${contactInfo || "To be shared"}
Package Interest: ${pkgInterest}${message.trim() ? `\nNotes: ${message.trim()}` : ""}`;

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bizName.trim() || !contactInfo.trim()) return;
    setInquirySent(true);
    setToast("Inquiry ready! Send via Messenger, Viber, or email.");
  };

  const handleCopyInquiry = async () => {
    const ok = await copyToClipboard(inquirySummary);
    if (ok) setToast("Inquiry details copied to clipboard.");
  };

  return (
    <div className="min-h-screen bg-white pb-24 text-[#0D0E0D] md:pb-0">
      <Toast message={toast} onClose={() => setToast(null)} />

      {/* 1. Sticky Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-[#E5E5E3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0" aria-label="Directmark Studio home">
            <DirectmarkLogo variant="light" size="sm" />
          </Link>

          <nav className="hidden items-center gap-6 text-[13px] font-medium text-[#525252] lg:flex">
            <a href="#work" className="transition-colors hover:text-[#0D0E0D]">
              Work &amp; Demos
            </a>
            <a href="#solutions" className="transition-colors hover:text-[#0D0E0D]">
              Solutions
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#0D0E0D]">
              Pricing
            </a>
            <a href="#reviews" className="transition-colors hover:text-[#0D0E0D]">
              Reviews
            </a>
            <a href="#faq" className="transition-colors hover:text-[#0D0E0D]">
              FAQ
            </a>
            <a href="#contact" className="transition-colors hover:text-[#0D0E0D]">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#0D0E0D] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1F201F] sm:px-5"
          >
            Request a Free Preview
          </a>
        </div>
      </header>

      <main>
        {/* 2. Hero Section */}
        <section className="border-b border-[#E5E5E3] bg-white">
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pt-20">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-3.5 py-1.5 text-xs font-medium text-[#0D0E0D]">
                <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                <span>{BRAND_CONTACT.location}</span>
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0D0E0D] sm:text-5xl lg:text-[58px]">
                Your direct mark online — verified, fast, and built to own.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg">
                Official websites, live availability calendars, and direct ordering tools for resorts, villas, cafes, and growing businesses — built so customers book direct instead of through middlemen or fake pages.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#work"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#15803D] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                >
                  <span>Explore Live Demos</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-7 text-sm font-semibold text-[#0D0E0D] transition-colors hover:bg-[#F9F9F8]"
                >
                  <span>Request a Free Preview</span>
                </a>
              </div>
            </div>

            {/* 4 Owner Benefit Tiles */}
            <div className="mt-14 grid grid-cols-2 gap-3 border-t border-[#E5E5E3] pt-8 sm:grid-cols-4 sm:gap-4">
              {[
                { value: "0%", label: "Booking Commission" },
                { value: "₱0/mo", label: "Mandatory Monthly Fees" },
                { value: "2–10 Days", label: "Delivery Timeline" },
                { value: "100%", label: "Owned by You" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 sm:p-5"
                >
                  <p className="font-mono text-2xl font-semibold tracking-tight text-[#0D0E0D] sm:text-[28px]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#525252]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Solutions Section */}
        <section
          id="solutions"
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-[#F9F9F8] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#15803D]">
                Solutions
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D0E0D] sm:text-3xl">
                Built around how local guests actually discover &amp; book
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {STUDIO_SOLUTIONS.map((sol) => (
                <div
                  key={sol.num}
                  className="rounded-2xl border border-[#E5E5E3] bg-white p-6"
                >
                  <span className="font-mono text-xs font-semibold text-[#15803D]">
                    {sol.num}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#0D0E0D]">
                    {sol.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                    {sol.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Selected Work & Interactive Live Demos */}
        <section
          id="work"
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                  Interactive Concept Showcase
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D0E0D] sm:text-3xl">
                  Selected work &amp; live demos
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#525252] sm:text-base">
                  Explore both interactive concepts on your phone or desktop. Each showcase also includes a PIN-protected owner view so you can experience day-to-day updates firsthand.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Primary Hero Demo: Casa Verde Private Villa */}
              <article className="overflow-hidden rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] lg:grid lg:grid-cols-12">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E5E3] bg-white lg:col-span-7 lg:aspect-auto lg:border-b-0 lg:border-r">
                  <img
                    src="/assets/resort-pool-hero.jpg"
                    alt="Casa Verde Private Villa concept showcase"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#15803D]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Primary Showcase · Private Villa
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                      Hospitality &amp; Staycations
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0D0E0D]">
                      Casa Verde Private Villa
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                      Interactive Day-Tour, Night-Swim, 22-Hr Overnight, and Cottage calendar paired with an Official Verified Booking Hub modal, live rate calculator, and tap-to-copy Wi-Fi room guidebook.
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {[
                        "Slot Calendar",
                        "Verified Booking Hub",
                        "Room Guidebook",
                        "Wi-Fi Tap-to-Copy",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#E5E5E3] bg-white px-2.5 py-1 text-[11px] font-medium text-[#0D0E0D]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 space-y-2.5">
                    <Link
                      href="/demo/resort"
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                    >
                      <span>Open Live Resort Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/demo/resort/admin"
                      className="inline-flex w-full items-center justify-center py-1 text-xs font-medium text-[#525252] underline-offset-4 hover:text-[#0D0E0D] hover:underline"
                    >
                      Preview Owner Controls (PIN: 1234) →
                    </Link>
                  </div>
                </div>
              </article>

              {/* Secondary Demo: Kape Lipa Roastery */}
              <article className="overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white lg:grid lg:grid-cols-12">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E5E3] bg-[#F9F9F8] lg:col-span-5 lg:aspect-auto lg:border-b-0 lg:border-r">
                  <img
                    src="/assets/cafe-spanish-latte.jpg"
                    alt="Kape Lipa Roastery mobile QR menu showcase"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-[#E5E5E3] bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#0D0E0D]">
                    Food &amp; Beverage Showcase
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                      Specialty Cafe &amp; Direct Orders
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0D0E0D]">
                      Kape Lipa Roastery
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                      Mobile-first QR menu with live item availability badges, drink size/milk/sweetness customizer, digital loyalty stamp card preview, and one-tap Messenger/Viber order summary — built for smooth direct pickup and delivery.
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {[
                        "QR Menu",
                        "Drink Customizer",
                        "Loyalty Stamp Card",
                        "Messenger / Viber Slip",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#E5E5E3] bg-[#F9F9F8] px-2.5 py-1 text-[11px] font-medium text-[#0D0E0D]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                    <Link
                      href="/demo/cafe"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0D0E0D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1F201F]"
                    >
                      <span>Open Live Cafe Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/demo/cafe/admin"
                      className="inline-flex items-center justify-center py-2 text-xs font-medium text-[#525252] underline-offset-4 hover:text-[#0D0E0D] hover:underline sm:px-3"
                    >
                      Preview Owner Controls (PIN: 1234) →
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 5. Who We Build For */}
        <section className="border-b border-[#E5E5E3] bg-[#F9F9F8] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#15803D]">
                Who We Build For
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D0E0D] sm:text-3xl">
                Focused on hospitality &amp; local businesses ready to own their channel
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WHO_WE_BUILD_FOR.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E5E5E3] bg-white p-5"
                >
                  <div className="mb-3 h-2 w-2 bg-[#15803D]" />
                  <h3 className="font-display text-base font-bold text-[#0D0E0D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#525252]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Transparent One-Time Pricing */}
        <section
          id="pricing"
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#15803D]">
                Transparent Pricing
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D0E0D] sm:text-3xl">
                One-time builds. Clear scope. Zero lock-in.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#525252] sm:text-base">
                Start with a focused quick launch or build a complete booking and ordering flagship — with no mandatory monthly software retainers.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {STUDIO_PRICING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`flex flex-col rounded-2xl border p-5 sm:p-6 ${
                    tier.popular
                      ? "border-[#0D0E0D] bg-[#F9F9F8] ring-1 ring-[#0D0E0D]/10"
                      : "border-[#E5E5E3] bg-white"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        tier.popular
                          ? "bg-[#15803D] text-white"
                          : "border border-[#E5E5E3] bg-[#F9F9F8] text-[#525252]"
                      }`}
                    >
                      {tier.popular ? "Most Popular" : tier.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#525252]">
                      <Clock className="h-3 w-3" />
                      {tier.delivery}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold leading-snug text-[#0D0E0D]">
                    {tier.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-[#0D0E0D]">
                    {tier.priceRange}
                  </p>
                  <p className="mt-0.5 text-xs text-[#525252]">
                    {tier.billing} · {tier.target}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#E5E5E3] pt-4 text-xs leading-relaxed text-[#525252]">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() =>
                      selectPackageAndScroll(`${tier.name} (${tier.priceRange})`)
                    }
                    className={`mt-6 flex h-11 w-full items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                      tier.popular
                        ? "bg-[#15803D] text-white hover:bg-[#166534]"
                        : "bg-[#0D0E0D] text-white hover:bg-[#1F201F]"
                    }`}
                  >
                    Request This Preview
                  </button>
                </div>
              ))}
            </div>

            {/* Domain Policy Note */}
            <div className="mt-5 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-5 py-3.5 text-xs leading-relaxed text-[#525252]">
              <strong className="text-[#0D0E0D]">Domain Note:</strong> Free{" "}
              <code className="rounded border border-[#E5E5E3] bg-white px-1 font-mono text-[11px]">
                .vercel.app
              </code>{" "}
              link included on every package. Custom{" "}
              <code className="rounded border border-[#E5E5E3] bg-white px-1 font-mono text-[11px]">
                .com
              </code>{" "}
              registration is included in{" "}
              <strong className="text-[#0D0E0D]">Full Digital Flagship</strong>{" "}
              only; <code className="font-mono text-[11px]">.com</code> on lower tiers and all{" "}
              <code className="font-mono text-[11px]">.ph</code> domains are billed at cost.
            </div>

            {/* Optional Managed Care Banner */}
            <div className="mt-4 rounded-2xl border border-[#E5E5E3] bg-white p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                    Optional Managed Care · Zero Lock-In
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0D0E0D]">
                    Every build runs at <span className="font-mono">₱0/mo</span> mandatory fee with self-serve owner controls.
                  </h3>
                  <p className="mt-1 text-sm text-[#525252]">
                    Prefer hands-off updates? Add optional care anytime — no contracts, pause or cancel whenever you like.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:shrink-0">
                  <div className="rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-4 py-3.5">
                    <p className="text-xs font-bold text-[#0D0E0D]">Starter Care</p>
                    <p className="mt-0.5 font-mono text-lg font-semibold text-[#0D0E0D]">
                      ₱399<span className="text-xs font-normal text-[#525252]">/mo</span>
                    </p>
                    <p className="font-mono text-[11px] font-medium text-[#15803D]">
                      ₱1,077/quarter (10% off)
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#15803D]/35 bg-[#F0FDF4]/50 px-4 py-3.5">
                    <p className="text-xs font-bold text-[#0D0E0D]">Growth Care</p>
                    <p className="mt-0.5 font-mono text-lg font-semibold text-[#0D0E0D]">
                      ₱799<span className="text-xs font-normal text-[#525252]">/mo</span>
                    </p>
                    <p className="font-mono text-[11px] font-medium text-[#15803D]">
                      ₱2,157/quarter (10% off)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. How It Works (3-Step Process) */}
        <section className="border-b border-[#E5E5E3] bg-[#F9F9F8] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#15803D]">
                How It Works
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D0E0D] sm:text-3xl">
                From your social link to a live official site in days
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Share Your Business Link",
                  desc: "Send your Facebook page, Instagram, or listing link with zero long forms.",
                },
                {
                  step: "02",
                  title: "Review a Custom Preview",
                  desc: "See your real photos, packages, and mobile layout before committing to the full build.",
                },
                {
                  step: "03",
                  title: "Refine & Launch in Days",
                  desc: "We finalize your details, connect your official links, and hand over simple phone controls.",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-[#E5E5E3] bg-white p-6"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D0E0D] font-mono text-xs font-semibold text-white">
                    {s.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0D0E0D]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Reviews & Founding Partner Program (Dark Featured Band + Corner Pixel Motif) */}
        <section
          id="reviews"
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl border border-[#0D0E0D] bg-[#0D0E0D] p-7 text-white sm:p-10 lg:p-12">
              <div className="relative z-10 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                  <Sparkles className="h-3 w-3 text-[#15803D]" />
                  Founding Partner Cohort
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                  Real partners, real results — zero fabricated testimonials.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                  We&apos;re currently opening our first three Founding Partner slots. Partners receive priority turnaround and a featured case study slot, and verified Google &amp; Facebook reviews will be published here post-launch.
                </p>
              </div>

              <div className="relative z-10 mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                {FOUNDING_PARTNER_SLOTS.map((partner) => (
                  <div
                    key={partner.slot}
                    className="rounded-2xl border border-white/15 bg-white/[0.04] p-5"
                  >
                    <p className="font-mono text-xs font-semibold text-[#4ADE80]">
                      {partner.slot}
                    </p>
                    <h3 className="mt-2 font-display text-base font-bold text-white">
                      {partner.focus}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                      {partner.perk}
                    </p>
                    <a
                      href="#contact"
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#4ADE80]"
                    >
                      <span>Reserve this slot</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ))}
              </div>

              <CornerPixelMotif
                size="md"
                className="absolute bottom-0 right-0 opacity-95"
              />
            </div>
          </div>
        </section>

        {/* 9. Owner FAQ Accordion */}
        <section
          id="faq"
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-[#F9F9F8] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#15803D]">
                FAQ
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D0E0D] sm:text-3xl">
                Questions business owners ask first
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E5E5E3] bg-white">
              {STUDIO_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="border-b border-[#E5E5E3] last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F9F9F8] sm:px-6"
                    >
                      <span className="font-display text-sm font-bold text-[#0D0E0D] sm:text-base">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#525252] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E5E5E3] bg-[#F9F9F8] px-5 py-4 text-sm leading-relaxed text-[#525252] sm:px-6">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. Newsletter — Direct Notes */}
        <section
          id="newsletter"
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-white py-14 sm:py-16"
        >
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#15803D]">
              Direct Notes
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D0E0D]">
              Monthly playbooks on owning your direct bookings
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525252]">
              Monthly, zero-spam playbooks on getting more direct bookings, cutting platform fees, and protecting your business online.
            </p>

            {newsletterDone ? (
              <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-[#15803D]/30 bg-[#F0FDF4] px-5 py-2.5 text-sm font-semibold text-[#15803D]">
                <CheckCircle2 className="h-4 w-4" />
                <span>You&apos;re subscribed to Direct Notes. Watch your inbox monthly!</span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="mx-auto mt-6 max-w-lg space-y-3"
              >
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@yourbusiness.com"
                    className="h-12 flex-1 rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-5 text-sm text-[#0D0E0D] placeholder:text-[#737373] focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!newsletterConsent}
                    className="h-12 shrink-0 rounded-full bg-[#0D0E0D] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#1F201F] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Subscribe
                  </button>
                </div>

                <label className="flex cursor-pointer items-start justify-center gap-2.5 text-left text-xs text-[#525252]">
                  <input
                    type="checkbox"
                    checked={newsletterConsent}
                    onChange={(e) => setNewsletterConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#D4D4D4] accent-[#15803D]"
                  />
                  <span>
                    I agree to receive occasional updates from Directmark Studio in accordance with the{" "}
                    <Link
                      href="/privacy"
                      className="font-semibold text-[#0D0E0D] underline underline-offset-2"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
              </form>
            )}
          </div>
        </section>

        {/* 11. Contact & Project Inquiry Section */}
        <section
          id="contact"
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-[#F9F9F8] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left: Direct Details */}
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#15803D]">
                  Contact &amp; Free Preview
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#0D0E0D]">
                  Request your custom mobile preview
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                  Send your social page or listing link and we&apos;ll share a working concept built around your real photos — no obligation, no sales pressure.
                </p>

                <dl className="mt-8 space-y-4 border-t border-[#E5E5E3] pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                        Email
                      </dt>
                      <dd className="font-medium text-[#0D0E0D]">
                        <a href={`mailto:${BRAND_CONTACT.email}`} className="hover:underline">
                          {BRAND_CONTACT.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                        Privacy / Data Protection
                      </dt>
                      <dd className="font-medium text-[#0D0E0D]">
                        <a href={`mailto:${BRAND_CONTACT.privacyEmail}`} className="hover:underline">
                          {BRAND_CONTACT.privacyEmail}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                        Location &amp; Official Social
                      </dt>
                      <dd className="font-medium text-[#0D0E0D]">
                        {BRAND_CONTACT.location}
                        <span className="block font-mono text-xs text-[#525252]">
                          {BRAND_CONTACT.handle}
                        </span>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                        Response Window
                      </dt>
                      <dd className="font-medium text-[#0D0E0D]">
                        {BRAND_CONTACT.hours}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap gap-2.5">
                  <a
                    href={buildMessengerUrl(
                      BRAND_CONTACT.messengerHandle,
                      "Hi Directmark Studio! I'd like to ask about a direct website preview for my business."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0D0E0D] px-5 text-xs font-semibold text-white hover:bg-[#1F201F]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message on Messenger</span>
                  </a>
                  <a
                    href={buildViberUrl(
                      "Hi Directmark Studio! I'd like to request a free preview for my business."
                    )}
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-5 text-xs font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Chat on Viber</span>
                  </a>
                </div>
              </div>

              {/* Right: RA 10173 Minimized Inquiry Form */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6 sm:p-8">
                  {!inquirySent ? (
                    <form onSubmit={handleInquirySubmit} className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="inq-biz"
                            className="mb-1.5 block text-xs font-semibold text-[#0D0E0D]"
                          >
                            Business Name *
                          </label>
                          <input
                            id="inq-biz"
                            type="text"
                            required
                            value={bizName}
                            onChange={(e) => setBizName(e.target.value)}
                            placeholder="e.g., Solis Private Villa"
                            className="h-12 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3.5 text-sm text-[#0D0E0D] placeholder:text-[#737373] focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="inq-type"
                            className="mb-1.5 block text-xs font-semibold text-[#0D0E0D]"
                          >
                            Business Type
                          </label>
                          <select
                            id="inq-type"
                            value={bizType}
                            onChange={(e) => setBizType(e.target.value)}
                            className="h-12 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-sm text-[#0D0E0D] focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                          >
                            <option>Private Resort / Pool Villa</option>
                            <option>Airbnb / Staycation</option>
                            <option>Cafe / Restaurant</option>
                            <option>Clinic / Salon / Event Venue</option>
                            <option>Other Local Business</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="inq-link"
                            className="mb-1.5 block text-xs font-semibold text-[#0D0E0D]"
                          >
                            Link to FB / IG / Listing
                          </label>
                          <input
                            id="inq-link"
                            type="text"
                            value={socialLink}
                            onChange={(e) => setSocialLink(e.target.value)}
                            placeholder="facebook.com/yourpage"
                            className="h-12 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3.5 text-sm text-[#0D0E0D] placeholder:text-[#737373] focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="inq-contact"
                            className="mb-1.5 block text-xs font-semibold text-[#0D0E0D]"
                          >
                            Best Contact Email or Mobile *
                          </label>
                          <input
                            id="inq-contact"
                            type="text"
                            required
                            value={contactInfo}
                            onChange={(e) => setContactInfo(e.target.value)}
                            placeholder="email or 09XX-XXX-XXXX"
                            className="h-12 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3.5 text-sm text-[#0D0E0D] placeholder:text-[#737373] focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="inq-pkg"
                          className="mb-1.5 block text-xs font-semibold text-[#0D0E0D]"
                        >
                          Package Interest
                        </label>
                        <select
                          id="inq-pkg"
                          value={pkgInterest}
                          onChange={(e) => setPkgInterest(e.target.value)}
                          className="h-12 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-sm text-[#0D0E0D] focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                        >
                          {STUDIO_PRICING_TIERS.map((tier) => {
                            const label = `${tier.name} (${tier.priceRange})`;
                            return (
                              <option key={tier.id} value={label}>
                                {label}
                              </option>
                            );
                          })}
                          <option value="Not sure yet — Recommend best fit">
                            Not sure yet — Recommend best fit
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="inq-msg"
                          className="mb-1.5 block text-xs font-semibold text-[#0D0E0D]"
                        >
                          Optional Message
                        </label>
                        <textarea
                          id="inq-msg"
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share any goals, launch date, or features you'd love to see..."
                          className="w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-3.5 text-sm text-[#0D0E0D] placeholder:text-[#737373] focus:border-[#0D0E0D] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <p className="text-[11px] leading-relaxed text-[#525252]">
                        By submitting this form, you agree to the processing of your inquiry details under our{" "}
                        <Link
                          href="/privacy"
                          className="font-semibold text-[#0D0E0D] underline underline-offset-2"
                        >
                          Privacy Policy (RA 10173)
                        </Link>
                        .
                      </p>

                      <button
                        type="submit"
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                      >
                        <span>Request Free Preview</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </form>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-start gap-3 rounded-xl border border-[#15803D]/25 bg-[#F0FDF4] p-4">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" />
                        <div>
                          <p className="text-sm font-bold text-[#0D0E0D]">
                            Preview brief prepared for {bizName}
                          </p>
                          <p className="mt-0.5 text-xs text-[#525252]">
                            Send directly via Messenger, Viber, or copy and email to {BRAND_CONTACT.email}. We reply within 24 hours (Mon–Sat).
                          </p>
                        </div>
                      </div>

                      <pre className="whitespace-pre-wrap rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 font-mono text-[11px] leading-relaxed text-[#0D0E0D]">
                        {inquirySummary}
                      </pre>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <a
                          href={buildMessengerUrl(BRAND_CONTACT.messengerHandle, inquirySummary)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#15803D] px-4 text-xs font-semibold text-white hover:bg-[#166534]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Send via Messenger</span>
                          <ExternalLink className="h-3.5 w-3.5 opacity-85" />
                        </a>
                        <a
                          href={buildViberUrl(inquirySummary)}
                          className="flex h-12 items-center justify-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-4 text-xs font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
                        >
                          <Phone className="h-4 w-4" />
                          <span>Send via Viber</span>
                        </a>
                      </div>

                      <div className="flex items-center justify-between pt-1 text-xs">
                        <button
                          type="button"
                          onClick={handleCopyInquiry}
                          className="inline-flex items-center gap-1.5 font-semibold text-[#0D0E0D] hover:underline"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Summary</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setInquirySent(false)}
                          className="font-medium text-[#525252] hover:text-[#0D0E0D]"
                        >
                          Edit Details
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 12. Dark Editorial Footer */}
      <footer className="relative overflow-hidden bg-[#0D0E0D] pb-24 pt-14 text-white md:pb-12">
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <DirectmarkLogo variant="dark" size="md" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
                {BRAND_CONTACT.tagline}
              </p>
              <p className="mt-2 font-mono text-xs text-white/55">
                {BRAND_CONTACT.handle} · {BRAND_CONTACT.domain}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-[1fr_1fr_1.45fr] md:col-span-8">
              <div>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white/50">
                  Explore
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-sm text-white/80">
                  <li><a href="#work" className="hover:text-white">Work &amp; Demos</a></li>
                  <li><a href="#solutions" className="hover:text-white">Solutions</a></li>
                  <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
                  <li><a href="#reviews" className="hover:text-white">Reviews</a></li>
                  <li><a href="#faq" className="hover:text-white">FAQ</a></li>
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white/50">
                  Legal
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-sm text-white/80">
                  <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                  <li><Link href="/terms" className="hover:text-white">Terms &amp; Disclaimers</Link></li>
                  <li><Link href="/privacy#cookies" className="hover:text-white">Cookie Notice</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white/50">
                  Connect
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-sm text-white/80">
                  <li>
                    <a href={`mailto:${BRAND_CONTACT.email}`} className="whitespace-nowrap hover:text-white">
                      {BRAND_CONTACT.email}
                    </a>
                  </li>
                  <li className="text-white/65">Lipa City, Batangas</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3 text-xs leading-relaxed text-white/55">
            <p className="max-w-4xl">
              Casa Verde Private Villa and Kape Lipa Roastery are fictional concept demonstrations created by Directmark Studio to illustrate booking and ordering experiences. All sample rates, schedules, and details are illustrative only.
            </p>
            <p className="text-white/70">
              © 2026 Directmark Studio. All rights reserved.
            </p>
          </div>
        </div>

        <CornerPixelMotif
          size="md"
          className="absolute bottom-0 right-0 opacity-90"
        />
      </footer>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E5E3] bg-white/95 px-4 py-2.5 backdrop-blur-sm md:hidden">
        <div className="flex items-center gap-2.5">
          <a
            href="#work"
            className="flex h-12 flex-1 items-center justify-center rounded-full border border-[#0D0E0D] bg-white text-xs font-semibold text-[#0D0E0D]"
          >
            Explore Demos
          </a>
          <a
            href="#contact"
            className="flex h-12 flex-[1.25] items-center justify-center gap-1.5 rounded-full bg-[#15803D] text-xs font-semibold text-white"
          >
            <span>Free Preview</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
