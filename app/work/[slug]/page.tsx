import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { DirectmarkLogo } from "@/components/ui/DirectmarkLogo";
import { buildOgImageUrl } from "@/lib/siteUrl";
import {
  getAllCaseStudySlugs,
  getCaseStudyBySlug,
} from "@/src/data/caseStudies";

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) {
    return { title: "Case Study Not Found — Directmark Studio" };
  }
  const ogImg = buildOgImageUrl({
    title: cs.title,
    subtitle: cs.subtitle,
    badge: cs.badge.toUpperCase(),
    theme: "light",
  });
  return {
    title: `${cs.title} | Directmark Studio`,
    description: cs.subtitle,
    openGraph: {
      title: cs.title,
      description: cs.subtitle,
      images: [{ url: ogImg, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      images: [ogImg],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  return (
    <div className="min-h-screen bg-white text-[#0D0E0D]">
      <header className="sticky top-0 z-30 border-b border-[#E5E5E3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" aria-label="Directmark Studio home">
            <DirectmarkLogo variant="light" size="sm" />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/#work"
              className="hidden items-center gap-1 text-xs font-medium text-[#525252] hover:text-[#0D0E0D] sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Work</span>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#15803D] px-4 text-xs font-semibold text-white hover:bg-[#166534]"
            >
              Request a Free Preview
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            {cs.badge}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0D0E0D] sm:text-5xl">
            {cs.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#525252]">
            {cs.subtitle}
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-[#525252]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#15803D]" />
              {cs.location}
            </span>
            <span>·</span>
            <span>{cs.category}</span>
          </p>
        </div>

        <div className="mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8]">
          <img
            src={cs.heroImage}
            alt={cs.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-6">
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              {cs.beforeProblem.heading}
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#525252]">
              {cs.beforeProblem.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#525252]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-[#15803D]/30 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              {cs.whatWeBuilt.heading}
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#0D0E0D]">
              {cs.whatWeBuilt.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold text-[#0D0E0D]">
            03 · Expected Operational Outcomes
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {cs.illustrativeOutcomes.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 sm:p-5"
              >
                <p className="font-mono text-2xl font-bold text-[#15803D] sm:text-3xl">
                  {item.metric}
                </p>
                <p className="mt-1 font-display text-xs font-bold text-[#0D0E0D]">
                  {item.label}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[#525252]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-[#0D0E0D] bg-[#0D0E0D] p-6 text-white sm:p-8">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4ADE80]">
            04 · Live Direct Link
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white">
            Test the full interactive concept on your phone
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-white/75">
            Tap through the live calendar, deposit calculator, Official Verified Booking Hub, and PIN-protected owner controls (PIN: 1234).
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={cs.liveDemoHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              <span>Open Live Concept</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href={cs.adminDemoHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 text-sm font-semibold text-white hover:bg-white/10"
            >
              <span>Open Owner Controls (PIN: 1234)</span>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#0D0E0D] hover:bg-[#F9F9F8]"
            >
              <span>Build One for My Property</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <p className="mt-8 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 text-xs leading-relaxed text-[#525252]">
          {cs.disclaimer}
        </p>
      </main>
    </div>
  );
}
