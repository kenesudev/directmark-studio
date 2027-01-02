import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { DirectmarkLogo } from "@/components/ui/DirectmarkLogo";
import { STUDIO_CONFIG } from "@/src/config/studio";

export const metadata: Metadata = {
  title: "Terms of Service & Disclaimers — Directmark Studio",
  description:
    "Terms of service, ownership policy, optional care terms, and fictional showcase disclaimers for Directmark Studio.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0D0E0D]">
      <header className="sticky top-0 z-20 border-b border-[#E5E5E3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="Back to Directmark Studio">
            <DirectmarkLogo variant="light" size="sm" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-3.5 py-1.5 text-xs font-semibold text-[#0D0E0D] hover:border-[#0D0E0D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back Home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-10 border-b border-[#E5E5E3] pb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E3] bg-[#F9F9F8] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0D0E0D]">
            <FileText className="h-3.5 w-3.5 text-[#15803D]" />
            Legal · Terms &amp; Disclaimers
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.02em] text-[#0D0E0D] sm:text-4xl">
            Terms of Service &amp; Disclaimers
          </h1>
          <p className="mt-2 font-mono text-xs text-[#525252]">
            Effective Date: December 30, 2026 · {STUDIO_CONFIG.shortLocation}
          </p>
        </div>

        <article className="space-y-8 text-sm leading-relaxed text-[#525252]">
          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              1. Scope of Services &amp; Project Start
            </h2>
            <p className="mt-2">
              Directmark Studio designs and deploys custom websites, interactive booking calendars, QR menus, and digital guest guidebooks. Submitting a preview request on this website does not constitute a binding contract. Formal scope, delivery timelines, and engagement details are confirmed privately in writing upon project approval.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              2. Revision Rounds
            </h2>
            <p className="mt-2">
              Each standard build includes <strong className="text-[#0D0E0D]">two (2) consolidated revision rounds</strong> on the staging preview (covering copy adjustments, rate updates, photo swaps, and minor layout refinements). Major structural additions requested after approval are quoted separately.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              3. Asset &amp; Domain Ownership
            </h2>
            <p className="mt-2">
              Upon completion of the agreed engagement, clients retain <strong className="text-[#0D0E0D]">100% ownership</strong> of their published brand assets, copy, photography supplied by the business, and any custom <code className="font-mono text-xs">.com</code> or <code className="font-mono text-xs">.ph</code> domains registered in their name. Directmark Studio retains the right to showcase non-confidential work in our portfolio unless requested otherwise in writing.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              4. Optional Managed Care Terms
            </h2>
            <p className="mt-2">
              Managed Care plans (Starter Care and Growth Care) are <strong className="text-[#0D0E0D]">100% optional with zero lock-in</strong>. Clients may pause or cancel before the next billing cycle with no termination penalties, and retain full access to their live site and self-serve owner controls.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-6">
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              5. Concept Showcase &amp; Third-Party Non-Affiliation Disclaimer
            </h2>
            <p className="mt-2">
              <strong className="text-[#0D0E0D]">Casa Verde Private Villa</strong>, <strong className="text-[#0D0E0D]">Kape Lipa Roastery</strong>, and <strong className="text-[#0D0E0D]">Lipa Rally Court Club</strong> are fictional concept demonstrations created by Directmark Studio to illustrate booking and ordering experiences. All sample rates, schedules, phone numbers, and venue details are illustrative only and do not represent real reservations or commercial offers.
            </p>
            <p className="mt-3">
              Directmark Studio is an independent studio and is <strong className="text-[#0D0E0D]">not affiliated with, endorsed by, or sponsored by</strong> Meta/Facebook, Messenger, Airbnb, Agoda, Booking.com, Viber, Google, or any listed sample venue.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              6. Limitation of Liability
            </h2>
            <p className="mt-2">
              To the fullest extent permitted by law, Directmark Studio shall not be liable for indirect, incidental, or consequential damages resulting from third-party platform outages, guest-to-business transaction disputes, or unverified impersonator pages outside the client&apos;s official published links.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              7. Governing Law &amp; Contact
            </h2>
            <p className="mt-2">
              These Terms are governed by the laws of the <strong className="text-[#0D0E0D]">Republic of the Philippines</strong>. Questions may be directed to{" "}
              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="font-semibold text-[#15803D] underline underline-offset-2"
              >
                {STUDIO_CONFIG.email}
              </a>
              .
            </p>
          </section>
        </article>
      </main>

      <footer className="border-t border-[#E5E5E3] bg-[#F9F9F8] py-8">
        <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-3 px-4 text-xs text-[#525252] sm:flex-row sm:items-center sm:px-6">
          <p>© 2026 Directmark Studio. All rights reserved.</p>
          <div className="flex gap-5 font-semibold text-[#0D0E0D]">
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link href="/#contact" className="hover:underline">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
