"use client";

import React, { useEffect, useRef, useState } from "react";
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
  Smartphone,
  Sparkles,
  ToggleRight,
  Zap,
} from "lucide-react";
import { BeforeAfterToggle } from "@/components/studio/BeforeAfterToggle";
import { PackageMatcher } from "@/components/studio/PackageMatcher";
import { SavingsCalculator } from "@/components/studio/SavingsCalculator";
import { CornerPixelMotif } from "@/components/ui/CornerPixelMotif";
import { DirectmarkLogo } from "@/components/ui/DirectmarkLogo";
import { Toast } from "@/components/ui/Toast";
import {
  DEMO_SHELF_PROTOTYPES,
  DIGITAL_MICRO_OFFERS,
  FOUNDING_PARTNER_SLOTS,
  OPTIONAL_ADDONS,
  SPECIALIZED_INDUSTRY_HUBS,
  STUDIO_FAQS,
  STUDIO_PRICING_TIERS,
  STUDIO_SOLUTIONS,
  WHO_WE_BUILD_FOR,
} from "@/lib/mockData";
import {
  buildMessengerUrl,
  buildViberChatUrl,
  copyToClipboard,
  formatPHP,
} from "@/lib/utils";
import { STUDIO_CONFIG } from "@/src/config/studio";

export function DirectmarkLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [toast, setToast] = useState<string | null>(null);
  const [shelfExpanded, setShelfExpanded] = useState(true);
  const [showMobileBar, setShowMobileBar] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const contactRef = useRef<HTMLElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    const contactEl = contactRef.current;
    const footerEl = footerRef.current;
    if (!heroEl) return;

    let pastHero = false;
    let inContactOrFooter = false;

    const update = () => setShowMobileBar(pastHero && !inContactOrFooter);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === heroEl) {
            pastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          }
          if (entry.target === contactEl || entry.target === footerEl) {
            if (entry.isIntersecting) {
              inContactOrFooter = true;
            } else {
              const contactRect = contactEl?.getBoundingClientRect();
              const footerRect = footerEl?.getBoundingClientRect();
              const vh = window.innerHeight;
              const contactVisible = Boolean(
                contactRect && contactRect.top < vh && contactRect.bottom > 0
              );
              const footerVisible = Boolean(
                footerRect && footerRect.top < vh && footerRect.bottom > 0
              );
              inContactOrFooter = contactVisible || footerVisible;
            }
          }
        }
        update();
      },
      { threshold: 0.05 }
    );

    observer.observe(heroEl);
    if (contactEl) observer.observe(contactEl);
    if (footerEl) observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  // Newsletter state (RA 10173 unchecked by default)
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterDone, setNewsletterDone] = useState(false);

  // Inquiry form state (RA 10173 minimized fields)
  const [bizName, setBizName] = useState("");
  const [bizType, setBizType] = useState("Private Resort / Pool Villa");
  const [socialLink, setSocialLink] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [pkgInterest, setPkgInterest] = useState(
    "Direct Booking / Order System (₱4,999 – ₱8,500)"
  );
  const [message, setMessage] = useState("");
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  const prefillAndScrollToContact = (
    pkgLabel: string,
    businessTypeOverride?: string,
    noteOverride?: string
  ) => {
    setPkgInterest(pkgLabel);
    if (businessTypeOverride) setBizType(businessTypeOverride);
    if (noteOverride) setMessage(noteOverride);
    setInquirySent(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterConsent || newsletterSubmitting)
      return;
    setNewsletterSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          email: newsletterEmail.trim(),
          consent: true,
        }),
      });
    } catch {
      // keep confirmation UX smooth even offline
    } finally {
      setNewsletterSubmitting(false);
      setNewsletterDone(true);
      setNewsletterEmail("");
      setNewsletterConsent(false);
      setToast("Subscribed to Direct Notes. Thank you!");
    }
  };

  const inquirySummary = `Hi ${STUDIO_CONFIG.name}! I'd like to request a free preview for ${
    bizName || "[My Business]"
  }.

Business Type: ${bizType}
FB / IG / Listing Link: ${socialLink || "To be shared"}
Best Contact: ${contactInfo || "To be shared"}
Package Interest: ${pkgInterest}${message.trim() ? `\nNotes: ${message.trim()}` : ""}`;

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bizName.trim() || !contactInfo.trim() || inquirySubmitting) return;
    setInquirySubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "inquiry",
          businessName: bizName.trim(),
          businessType: bizType,
          socialLink: socialLink.trim(),
          contact: contactInfo.trim(),
          packageInterest: pkgInterest,
          message: message.trim(),
          consent: true,
        }),
      });
    } catch {
      // non-fatal; Messenger/Email handoff below guarantees delivery
    } finally {
      setInquirySubmitting(false);
      setInquirySent(true);
      setToast(
        hasViber
          ? "Inquiry ready! Send via Messenger, Viber, or email."
          : "Inquiry ready! Send via Messenger or email."
      );
    }
  };

  const handleCopyInquiry = async () => {
    const ok = await copyToClipboard(inquirySummary);
    if (ok) setToast("Inquiry details copied to clipboard.");
  };

  const hasViber = Boolean(STUDIO_CONFIG.viberNumber.trim());
  const viberDirectHref = hasViber ? buildViberChatUrl(STUDIO_CONFIG.viberNumber) : "";

  return (
    <div className="min-h-screen bg-white pb-24 text-[#0D0E0D] md:pb-0">
      <Toast message={toast} onClose={() => setToast(null)} />

      {/* 1. Sticky Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-[#E5E5E3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0" aria-label="Directmark Studio home">
            <DirectmarkLogo variant="light" size="sm" />
          </Link>

          <nav className="hidden items-center gap-5 text-[13px] font-medium text-[#525252] lg:flex">
            <a href="#work" className="transition-colors hover:text-[#0D0E0D]">
              Work &amp; Demos
            </a>
            <a href="#solutions" className="transition-colors hover:text-[#0D0E0D]">
              Solutions
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#0D0E0D]">
              Pricing
            </a>
            <Link href="/verified" className="transition-colors hover:text-[#15803D]">
              Verified Directory
            </Link>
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
        <section ref={heroRef} className="border-b border-[#E5E5E3] bg-white">
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pt-20">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-3.5 py-1.5 text-xs font-medium text-[#0D0E0D]">
                <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                <span>{STUDIO_CONFIG.location}</span>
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

              <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#525252] sm:text-sm">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#15803D]" />
                <em>
                  See your own business live in a custom mobile preview before you spend a single peso.
                </em>
              </p>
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

            {/* 3G/4G Provincial Speed Proof Strip */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-xl border border-[#E5E5E3] bg-white px-4 py-3 font-mono text-[11px] font-medium text-[#525252]">
              <span className="inline-flex items-center gap-1.5 text-[#0D0E0D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                Sub-1s Mobile Load
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-[#15803D]" />
                Built for 3G/4G Provincial Data
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 text-[#15803D]" />
                Zero App Downloads
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#15803D]" />
                48px Thumb-Friendly Tap Targets
              </span>
            </div>
          </div>
        </section>

        {/* 3. Solutions Section + Before/After Toggle */}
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

            <BeforeAfterToggle />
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
                  Explore all three interactive concepts on your phone or desktop. Each showcase also includes a PIN-protected owner view so you can experience day-to-day updates firsthand.
                </p>
              </div>
              <Link
                href="/verified"
                className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-4 py-2 text-xs font-semibold text-[#0D0E0D] hover:border-[#15803D] md:self-auto"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" />
                <span>Browse Verified Directory →</span>
              </Link>
            </div>

            {/* Standardized 3-Column Hero Demo Cards */}
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
              {/* Casa Verde Private Villa */}
              <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8]">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E5E3] bg-white">
                  <img
                    src="/assets/resort-pool-hero.jpg"
                    alt="Casa Verde Private Villa concept showcase"
                    className="h-full w-full object-cover transition-transform duration-500 ease-editorial hover:scale-[1.02]"
                  />
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-[#15803D]">
                    <ShieldCheck className="h-3 w-3" />
                    Private Villa
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                      Hospitality &amp; Staycations
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#0D0E0D]">
                      Casa Verde Private Villa
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#525252]">
                      Day-Tour, Night-Swim, 22-Hr Overnight &amp; Cottage calendar, Official Verified Hub, Open / On Hold / Booked dots &amp; EN/Taglish mode.
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {["Slot Calendar", "Verified Hub", "Guidebook", "EN | Taglish"].map(
                        (tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#E5E5E3] bg-white px-2 py-0.5 text-[10px] font-medium text-[#0D0E0D]"
                          >
                            {tag}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div className="mt-auto space-y-2 pt-6">
                    <Link
                      href="/demo/resort"
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#166534] active:scale-[0.98]"
                    >
                      <span>Open Live Resort Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <div className="flex min-h-[40px] flex-col items-center gap-1 pt-0.5">
                      <Link
                        href="/demo/resort/admin"
                        className="text-[11px] font-medium text-[#525252] underline-offset-4 hover:text-[#0D0E0D] hover:underline"
                      >
                        Preview Owner Controls (PIN: 1234) →
                      </Link>
                      <Link
                        href="/work/casa-verde-villa"
                        className="font-mono text-[10px] font-semibold text-[#15803D] underline-offset-4 hover:underline"
                      >
                        Read Concept Blueprint →
                      </Link>
                    </div>
                  </div>
                </div>
              </article>

              {/* Kape Lipa Roastery */}
              <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8]">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E5E3] bg-white">
                  <img
                    src="/assets/cafe-spanish-latte.jpg"
                    alt="Kape Lipa Roastery mobile QR menu showcase"
                    className="h-full w-full object-cover transition-transform duration-500 ease-editorial hover:scale-[1.02]"
                  />
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-[#15803D]">
                    <ShieldCheck className="h-3 w-3" />
                    Cafe &amp; Orders
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                      Specialty Cafe &amp; Direct Orders
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#0D0E0D]">
                      Kape Lipa Roastery
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#525252]">
                      Mobile QR menu with 9 distinct photos, drink customizer (oat included where listed), digital loyalty stamp card &amp; EN/Taglish mode.
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {["QR Menu", "Customizer", "Loyalty Card", "EN | Taglish"].map(
                        (tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#E5E5E3] bg-white px-2 py-0.5 text-[10px] font-medium text-[#0D0E0D]"
                          >
                            {tag}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div className="mt-auto space-y-2 pt-6">
                    <Link
                      href="/demo/cafe"
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0D0E0D] px-5 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#1F201F] active:scale-[0.98]"
                    >
                      <span>Open Live Cafe Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <div className="flex min-h-[40px] flex-col items-center gap-1 pt-0.5">
                      <Link
                        href="/demo/cafe/admin"
                        className="text-[11px] font-medium text-[#525252] underline-offset-4 hover:text-[#0D0E0D] hover:underline"
                      >
                        Preview Owner Controls (PIN: 1234) →
                      </Link>
                    </div>
                  </div>
                </div>
              </article>

              {/* Lipa Rally Court Club */}
              <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8]">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E5E3] bg-white">
                  <img
                    src="/assets/court-hero.jpg"
                    alt="Lipa Rally Court Club covered pickleball showcase"
                    className="h-full w-full object-cover transition-transform duration-500 ease-editorial hover:scale-[1.02]"
                  />
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-[#15803D]">
                    <ShieldCheck className="h-3 w-3" />
                    Sports Court
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252]">
                      Pickleball &amp; Multi-Use Courts
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#0D0E0D]">
                      Lipa Rally Court Club
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#525252]">
                      Hourly covered court reservations (Day/Prime rates), live Open-Play queue, paddle &amp; ball add-ons &amp; EN/Taglish mode.
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {["Hourly Slots", "Open-Play Queue", "Gear Rentals", "EN | Taglish"].map(
                        (tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#E5E5E3] bg-white px-2 py-0.5 text-[10px] font-medium text-[#0D0E0D]"
                          >
                            {tag}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div className="mt-auto space-y-2 pt-6">
                    <Link
                      href="/demo/court"
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 text-xs font-semibold text-white transition-all duration-150 ease-editorial hover:bg-[#166534] active:scale-[0.98]"
                    >
                      <span>Open Live Court Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <div className="flex min-h-[40px] flex-col items-center gap-1 pt-0.5">
                      <Link
                        href="/demo/court/admin"
                        className="text-[11px] font-medium text-[#525252] underline-offset-4 hover:text-[#0D0E0D] hover:underline"
                      >
                        Preview Owner Controls (PIN: 1234) →
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* Inline 3-Step /admin Walkthrough Strip */}
            <div className="mt-8 rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-5 sm:p-6">
              <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#15803D]">
                10-Second Owner Control Walkthrough
              </p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {[
                  {
                    icon: Smartphone,
                    step: "01",
                    title: "Open Owner Panel on Phone",
                    desc: "Tap your private PIN-protected link from any mobile browser — no app install needed.",
                  },
                  {
                    icon: ToggleRight,
                    step: "02",
                    title: "Tap Date or Toggle Sold Out",
                    desc: "Mark slots Open / On Hold / Booked, adjust rates, or toggle sold-out drinks in one tap.",
                  },
                  {
                    icon: Zap,
                    step: "03",
                    title: "Live Instantly for Guests",
                    desc: "Your public page updates right away so guests always see accurate dates and pricing.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="flex items-start gap-3.5 rounded-xl border border-[#E5E5E3] bg-white p-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0FDF4] text-[#15803D]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] font-bold text-[#15803D]">
                          STEP {item.step}
                        </p>
                        <h3 className="font-display text-sm font-bold text-[#0D0E0D]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#525252]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Expandable Demo Shelf */}
            <div className="mt-8 rounded-2xl border border-[#E5E5E3] bg-white p-5 sm:p-6">
              <button
                type="button"
                onClick={() => setShelfExpanded((v) => !v)}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252]">
                    Expandable Demo Shelf
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-[#0D0E0D]">
                    More Industry Prototypes (Preview on Request)
                  </h3>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#525252] transition-transform ${
                    shelfExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              {shelfExpanded && (
                <div className="no-scrollbar mt-5 flex gap-3.5 overflow-x-auto pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible">
                  {DEMO_SHELF_PROTOTYPES.map((proto) => (
                    <div
                      key={proto.title}
                      className="flex min-w-[230px] flex-col justify-between rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 lg:min-w-0"
                    >
                      <div>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
                          {proto.category}
                        </span>
                        <h4 className="mt-1 font-display text-sm font-bold leading-snug text-[#0D0E0D]">
                          {proto.title}
                        </h4>
                        <p className="mt-1 font-mono text-xs font-semibold text-[#0D0E0D]">
                          {proto.price}
                        </p>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-[#525252]">
                          {proto.desc}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          prefillAndScrollToContact(
                            "Direct Booking / Order System (₱4,999 – ₱8,500)",
                            undefined,
                            `I'd like to request a preview of the ${proto.title} (${proto.price}).`
                          )
                        }
                        className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:underline"
                      >
                        <span>Request Preview</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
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

        {/* 5b. 15-Second Matcher & Commission-Savings Calculator (right above #pricing) */}
        <section className="border-b border-[#E5E5E3] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
            <PackageMatcher
              onSelectRecommendation={(businessType, contactPkg) =>
                prefillAndScrollToContact(contactPkg, businessType)
              }
            />
            <SavingsCalculator />
          </div>
        </section>

        {/* 6. Transparent One-Time Pricing */}
        <section
          id="pricing"
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-[#F9F9F8] py-16 sm:py-20"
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

            {/* Digital Micro-Offers Strip (₱499 – ₱1,999 · 100% Remote Phase 1) */}
            <div className="mb-6 rounded-2xl border border-[#E5E5E3] bg-white p-5 sm:p-6">
              <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#15803D]">
                    100% Digital Micro-Offers · ₱499 – ₱1,999
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-[#0D0E0D]">
                    Fast, remote-delivered essentials before a full build
                  </h3>
                </div>
                <Link
                  href="/start"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:underline"
                >
                  <span>Guided 60-Second Intake</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {DIGITAL_MICRO_OFFERS.map((micro) => (
                  <div
                    key={micro.name}
                    className="flex h-full flex-col justify-between rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono text-base font-bold tabular-nums text-[#0D0E0D]">
                          {micro.price}
                        </span>
                        <span className="font-mono text-[10px] text-[#525252]">
                          {micro.turnaround} · {micro.cadence}
                        </span>
                      </div>
                      <h4 className="mt-1 font-display text-sm font-bold text-[#0D0E0D]">
                        {micro.name}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#525252]">
                        {micro.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-[#525252]">
                100% remote Phase 1 delivery: all QR codes are supplied as downloadable print-ready PDF/PNG vector files you can print locally anytime.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {STUDIO_PRICING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`flex flex-col rounded-2xl border p-5 ${
                    tier.popular
                      ? "border-[#0D0E0D] bg-white ring-1 ring-[#0D0E0D]/10"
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
                  <p className="mt-1.5 whitespace-nowrap font-mono text-xl font-semibold tracking-tight text-[#0D0E0D] xl:text-[21px]">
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
                      prefillAndScrollToContact(`${tier.name} (${tier.priceRange})`)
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
            <div className="mt-5 rounded-xl border border-[#E5E5E3] bg-white px-5 py-3.5 text-xs leading-relaxed text-[#525252]">
              <strong className="text-[#0D0E0D]">Domain Note:</strong> Free managed hosting link included on every package. Custom{" "}
              <code className="rounded border border-[#E5E5E3] bg-[#F9F9F8] px-1 font-mono text-[11px]">
                .com
              </code>{" "}
              registration is included in{" "}
              <strong className="text-[#0D0E0D]">Full Digital Flagship</strong>{" "}
              only; <code className="font-mono text-[11px]">.com</code> on lower tiers and all{" "}
              <code className="font-mono text-[11px]">.ph</code> domains are billed at cost.
            </div>

            {/* Optional Managed Care Banner with Scope Bullets */}
            <div className="mt-4 rounded-2xl border border-[#E5E5E3] bg-white p-5 sm:p-6">
              <div className="mb-5 flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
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
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-[#0D0E0D]">Starter Care</p>
                      <p className="mt-0.5 font-mono text-xl font-semibold text-[#0D0E0D]">
                        ₱399<span className="text-xs font-normal text-[#525252]">/mo</span>
                      </p>
                    </div>
                    <span className="rounded-full border border-[#E5E5E3] bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#15803D]">
                      ₱1,077/qtr (10% off)
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5 border-t border-[#E5E5E3] pt-3 text-xs text-[#525252]">
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                      <span>Minor text, photo &amp; rate edits (up to 4 requests/month)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                      <span>24–48 hr turnaround + uptime check</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-[#15803D]/35 bg-[#F0FDF4]/50 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-[#0D0E0D]">Growth Care</p>
                      <p className="mt-0.5 font-mono text-xl font-semibold text-[#0D0E0D]">
                        ₱799<span className="text-xs font-normal text-[#525252]">/mo</span>
                      </p>
                    </div>
                    <span className="rounded-full bg-[#15803D] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                      ₱2,157/qtr (10% off)
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5 border-t border-[#15803D]/20 pt-3 text-xs text-[#525252]">
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                      <span>Unlimited menu/rate updates + seasonal promo banners</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                      <span>Monthly Google Business Profile updates + priority turnaround</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* "What 100% Owned by You Actually Means" 4-Point Trust Box */}
            <div className="mt-6 rounded-2xl border border-[#0D0E0D] bg-white p-6 sm:p-7">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#15803D]">
                Owner Guarantee
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#0D0E0D]">
                What &ldquo;100% Owned by You&rdquo; actually means
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    num: "01",
                    title: "Domain in Your Name",
                    desc: "Your custom domain is registered directly to your business with full ownership keys.",
                  },
                  {
                    num: "02",
                    title: "Asset Ownership",
                    desc: "You retain complete ownership of all website copy, photos, branding, and inquiry data.",
                  },
                  {
                    num: "03",
                    title: "₱0 Mandatory Fees Forever",
                    desc: "Fast hosting and phone-friendly owner controls run with zero required monthly subscriptions.",
                  },
                  {
                    num: "04",
                    title: "Zero Lock-In",
                    desc: "Pause, cancel, or resume optional Care Plans anytime without losing your website or domain.",
                  },
                ].map((pt) => (
                  <div
                    key={pt.num}
                    className="rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4"
                  >
                    <span className="font-mono text-xs font-bold text-[#15803D]">
                      {pt.num}
                    </span>
                    <h4 className="mt-1.5 font-display text-sm font-bold text-[#0D0E0D]">
                      {pt.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#525252]">
                      {pt.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Specialized Industry Hubs & Optional Add-Ons Grid */}
            <div className="mt-12">
              <div className="mb-6 max-w-2xl">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#15803D]">
                  More Industries We Build For
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D0E0D]">
                  Specialized hubs &amp; optional add-ons
                </h3>
                <p className="mt-1 text-sm text-[#525252]">
                  Built on the same fast mobile engine — pick the exact hub or add-on tailored to your operations.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {SPECIALIZED_INDUSTRY_HUBS.map((hub) => (
                  <div
                    key={hub.name}
                    className="flex flex-col justify-between rounded-xl border border-[#E5E5E3] bg-white p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-sm font-bold leading-snug text-[#0D0E0D]">
                          {hub.name}
                        </h4>
                        <span className="shrink-0 font-mono text-[10px] text-[#525252]">
                          {hub.timeline}
                        </span>
                      </div>
                      <p className="mt-1 whitespace-nowrap font-mono text-base font-semibold text-[#15803D]">
                        {hub.price}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#525252]">
                        {hub.desc}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        prefillAndScrollToContact(
                          "Direct Booking / Order System (₱4,999 – ₱8,500)",
                          undefined,
                          `Interested in ${hub.name} (${hub.price}).`
                        )
                      }
                      className="mt-4 inline-flex items-center gap-1 self-start text-xs font-semibold text-[#0D0E0D] hover:text-[#15803D] hover:underline"
                    >
                      <span>Request Preview</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Enhanced Digital Add-Ons Row */}
              <div className="mt-6 rounded-2xl border border-[#E5E5E3] bg-white p-5 sm:p-6">
                <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#15803D]">
                  Optional Digital Add-Ons (100% Remote Phase 1)
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {OPTIONAL_ADDONS.map((addon) => (
                    <div
                      key={addon.name}
                      className="rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-3.5"
                    >
                      <p className="font-mono text-sm font-bold tabular-nums text-[#0D0E0D]">
                        {addon.price}
                      </p>
                      <h4 className="mt-1 font-display text-xs font-bold leading-snug text-[#0D0E0D]">
                        {addon.name}
                      </h4>
                      <p className="mt-1 text-[10px] leading-relaxed text-[#525252]">
                        {addon.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. How It Works */}
        <section className="border-b border-[#E5E5E3] bg-white py-16 sm:py-20">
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
                  desc: "See your real photos, packages, and mobile layout before committing a single peso.",
                },
                {
                  step: "03",
                  title: "Refine & Launch in Days",
                  desc: "We finalize your details, connect your official links, and hand over simple phone controls.",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-6"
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

        {/* 8. Reviews & Founding Partner Program */}
        <section
          id="reviews"
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-[#F9F9F8] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl border border-[#0D0E0D] bg-[#0D0E0D] p-7 text-white sm:p-10 lg:p-12">
              <div className="relative z-10 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                  <Sparkles className="h-3 w-3 text-[#4ADE80]" />
                  Founding Partner Cohort · {formatPHP(STUDIO_CONFIG.foundingRate)}
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                  Real partners, real results — zero fabricated testimonials.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                  We&apos;re opening our first three Founding Partner slots at{" "}
                  <strong className="text-white">
                    {formatPHP(STUDIO_CONFIG.foundingRate)} Founding Partner Rate
                  </strong>{" "}
                  (Reg. {formatPHP(STUDIO_CONFIG.regularRate)} Direct Booking Hub + Free Featured{" "}
                  <Link href="/verified" className="underline underline-offset-2 hover:text-[#4ADE80]">
                    /verified
                  </Link>{" "}
                  Listing). Verified Google &amp; Facebook reviews publish here post-launch.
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
                    <p className="mt-1 font-mono text-xs font-semibold text-white">
                      {partner.rate}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                      {partner.perk}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        prefillAndScrollToContact(
                          "Direct Booking / Order System (₱4,999 – ₱8,500)",
                          undefined,
                          `Interested in Founding Partner ${partner.slot} (${partner.focus}) — ₱6,500 Founding Partner Rate.`
                        )
                      }
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#4ADE80]"
                    >
                      <span>Reserve this slot</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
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
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-white py-16 sm:py-20"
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
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-[#F9F9F8] py-14 sm:py-16"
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
                    className="h-12 flex-1 rounded-full border border-[#E5E5E3] bg-white px-5 text-base text-[#0D0E0D] placeholder:text-[#737373] focus:border-[#0D0E0D] focus:outline-none sm:text-sm"
                  />
                  <button
                    type="submit"
                    disabled={!newsletterConsent || newsletterSubmitting}
                    className="h-12 shrink-0 rounded-full bg-[#0D0E0D] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#1F201F] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {newsletterSubmitting ? "Saving..." : "Subscribe"}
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

        {/* Built in Lipa City Local Presence Strip (Above #contact) */}
        <section className="border-b border-[#E5E5E3] bg-white py-5">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2.5 px-4 text-xs font-medium text-[#0D0E0D] sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#15803D]" />
              Locally Built in Lipa City, Batangas
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
              Serving CALABARZON &amp; Nationwide
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-[#15803D]" />
              Mon–Sat Direct Support (Replies Within 24 Hrs)
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" />
              Optional In-Person Walkthrough for Lipa &amp; Batangas Owners
            </span>
          </div>
        </section>

        {/* 11. Contact & Project Inquiry Section */}
        <section
          ref={contactRef}
          id="contact"
          className="scroll-mt-16 border-b border-[#E5E5E3] bg-[#F9F9F8] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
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
                        <a href={`mailto:${STUDIO_CONFIG.email}`} className="break-all hover:underline">
                          {STUDIO_CONFIG.email}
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
                        <a href={`mailto:${STUDIO_CONFIG.privacyEmail}`} className="break-all hover:underline">
                          {STUDIO_CONFIG.privacyEmail}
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
                        {STUDIO_CONFIG.location}
                        <a
                          href={STUDIO_CONFIG.socialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block font-mono text-xs text-[#15803D] hover:underline"
                        >
                          {STUDIO_CONFIG.handle} ↗
                        </a>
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
                        {STUDIO_CONFIG.hours}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap gap-2.5">
                  <a
                    href={STUDIO_CONFIG.messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0D0E0D] px-5 text-xs font-semibold text-white hover:bg-[#1F201F]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message on Messenger</span>
                  </a>
                  {hasViber ? (
                    <a
                      href={viberDirectHref}
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-5 text-xs font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Chat on Viber</span>
                    </a>
                  ) : (
                    <a
                      href={`mailto:${STUDIO_CONFIG.email}`}
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-5 text-xs font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Email Studio</span>
                    </a>
                  )}
                </div>
              </div>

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
                            className="h-12 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3.5 text-base text-[#0D0E0D] placeholder:text-[#737373] focus:border-[#0D0E0D] focus:bg-white focus:outline-none sm:text-sm"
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
                            className="h-12 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-base text-[#0D0E0D] focus:border-[#0D0E0D] focus:bg-white focus:outline-none sm:text-sm"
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
                            className="h-12 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3.5 text-base text-[#0D0E0D] placeholder:text-[#737373] focus:border-[#0D0E0D] focus:bg-white focus:outline-none sm:text-sm"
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
                            className="h-12 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3.5 text-base text-[#0D0E0D] placeholder:text-[#737373] focus:border-[#0D0E0D] focus:bg-white focus:outline-none sm:text-sm"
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
                          className="h-12 w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] px-3 text-base text-[#0D0E0D] focus:border-[#0D0E0D] focus:bg-white focus:outline-none sm:text-sm"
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
                          className="w-full rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-3.5 text-base text-[#0D0E0D] placeholder:text-[#737373] focus:border-[#0D0E0D] focus:bg-white focus:outline-none sm:text-sm"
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
                        disabled={inquirySubmitting}
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#166534] disabled:opacity-60"
                      >
                        <span>
                          {inquirySubmitting ? "Preparing..." : "Request Free Preview"}
                        </span>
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
                            {hasViber
                              ? `Send directly via Messenger, Viber, or copy and email to ${STUDIO_CONFIG.email}. We reply within 24 hours (Mon–Sat).`
                              : `Send directly via Messenger or copy and email to ${STUDIO_CONFIG.email}. We reply within 24 hours (Mon–Sat).`}
                          </p>
                        </div>
                      </div>

                      <pre className="whitespace-pre-wrap rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 font-mono text-[11px] leading-relaxed text-[#0D0E0D]">
                        {inquirySummary}
                      </pre>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <a
                          href={buildMessengerUrl(
                            STUDIO_CONFIG.messengerHandle,
                            inquirySummary
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#15803D] px-4 text-xs font-semibold text-white hover:bg-[#166534]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Send via Messenger</span>
                          <ExternalLink className="h-3.5 w-3.5 opacity-85" />
                        </a>
                        {hasViber ? (
                          <a
                            href={viberDirectHref}
                            className="flex h-12 items-center justify-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-4 text-xs font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
                          >
                            <Phone className="h-4 w-4" />
                            <span>Chat on Viber</span>
                          </a>
                        ) : (
                          <a
                            href={`mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(
                              `Free Preview Request — ${bizName}`
                            )}&body=${encodeURIComponent(inquirySummary)}`}
                            className="flex h-12 items-center justify-center gap-2 rounded-full border border-[#0D0E0D] bg-white px-4 text-xs font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
                          >
                            <Mail className="h-4 w-4" />
                            <span>Send via Email</span>
                          </a>
                        )}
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
      <footer
        ref={footerRef}
        className="relative overflow-hidden bg-[#0D0E0D] pb-24 pt-14 text-white md:pb-12"
      >
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <DirectmarkLogo variant="dark" size="md" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
                {STUDIO_CONFIG.tagline}
              </p>
              <a
                href={STUDIO_CONFIG.socialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block font-mono text-xs text-white/65 hover:text-white hover:underline"
              >
                {STUDIO_CONFIG.handle} ↗
              </a>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-[1fr_1fr_1.5fr] md:col-span-8">
              <div>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white/50">
                  Explore
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-sm text-white/80">
                  <li><a href="#work" className="hover:text-white">Work &amp; Demos</a></li>
                  <li><a href="#solutions" className="hover:text-white">Solutions</a></li>
                  <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
                  <li><Link href="/verified" className="hover:text-white">Verified Directory</Link></li>
                  <li><Link href="/verify" className="hover:text-white">Scam Checker (/verify)</Link></li>
                  <li><Link href="/start" className="hover:text-white">60-Sec Intake (/start)</Link></li>
                  <li><Link href="/onboarding" className="hover:text-white">Client Checklist</Link></li>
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
                    <a
                      href={`mailto:${STUDIO_CONFIG.email}`}
                      className="block hover:text-white"
                    >
                      <span className="font-semibold text-white">Email Studio</span>
                      <span className="mt-0.5 block break-words text-[11px] leading-snug text-white/60">
                        {STUDIO_CONFIG.email}
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={STUDIO_CONFIG.messengerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      Messenger ↗
                    </a>
                  </li>
                  {hasViber && (
                    <li>
                      <a href={viberDirectHref} className="hover:text-white">
                        Viber Chat ↗
                      </a>
                    </li>
                  )}
                  <li className="text-white/65">{STUDIO_CONFIG.shortLocation}</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3 text-xs leading-relaxed text-white/55">
            <p className="max-w-4xl">
              Casa Verde Private Villa, Kape Lipa Roastery, and Lipa Rally Court Club are fictional concept demonstrations created by Directmark Studio to illustrate booking and ordering experiences. All sample rates, schedules, and details are illustrative only.
            </p>
            <p className="text-white/70">
              © 2026 {STUDIO_CONFIG.name}. All rights reserved.
            </p>
          </div>
        </div>

        <CornerPixelMotif
          size="md"
          className="absolute bottom-0 right-0 opacity-90"
        />
      </footer>

      {/* Viewport-Aware Floating Mobile Quick-Inquiry Bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E5E3] bg-white/95 px-4 py-2.5 backdrop-blur-sm transition-transform duration-200 lg:hidden ${
          showMobileBar ? "translate-y-0" : "pointer-events-none translate-y-full"
        }`}
        aria-hidden={!showMobileBar}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-display text-xs font-bold text-[#0D0E0D]">
              Free Custom Preview
            </p>
            <p className="font-mono text-[10px] font-semibold text-[#15803D]">
              ₱0/mo mandatory fees
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#15803D] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            <span>Request Preview</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
