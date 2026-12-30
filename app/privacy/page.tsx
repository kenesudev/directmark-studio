import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { DirectmarkLogo } from "@/components/ui/DirectmarkLogo";
import { STUDIO_CONFIG } from "@/src/config/studio";

export const metadata: Metadata = {
  title: "Privacy Policy (RA 10173) — Directmark Studio",
  description:
    "How Directmark Studio collects, protects, and processes personal data in compliance with the Philippine Data Privacy Act of 2012 (RA 10173).",
};

export default function PrivacyPage() {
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
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#F0FDF4] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Philippine Data Privacy Act · RA 10173
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.02em] text-[#0D0E0D] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 font-mono text-xs text-[#525252]">
            Effective Date: December 30, 2026 · {STUDIO_CONFIG.shortLocation}
          </p>
        </div>

        <article className="space-y-8 text-sm leading-relaxed text-[#525252]">
          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              1. Who We Are
            </h2>
            <p className="mt-2">
              <strong className="text-[#0D0E0D]">Directmark Studio</strong> is an independent digital studio based in Lipa City, Batangas, Philippines, serving resorts, villas, cafes, and growing businesses nationwide. We are committed to protecting personal information in accordance with{" "}
              <strong className="text-[#0D0E0D]">Republic Act No. 10173 (Data Privacy Act of 2012)</strong>, its Implementing Rules and Regulations, and issuances of the National Privacy Commission (NPC).
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              2. Data We Collect (Data Minimization)
            </h2>
            <p className="mt-2">
              We collect only the minimum details necessary to respond to your request:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Business name and business category</li>
              <li>Contact email address, mobile number, or Messenger/Viber handle</li>
              <li>Public business link (Facebook page, Instagram profile, or listing URL)</li>
              <li>Optional project inquiry notes you choose to share</li>
              <li>Email address for our optional <em>Direct Notes</em> newsletter (strictly opt-in)</li>
            </ul>
            <p className="mt-3 rounded-xl border border-[#E5E5E3] bg-[#F9F9F8] p-4 text-xs text-[#0D0E0D]">
              We do <strong>not</strong> request government-issued IDs, home addresses, or payment card numbers through this public website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              3. Purpose &amp; Lawful Basis (Sec. 12)
            </h2>
            <p className="mt-2">
              We process personal information solely on the basis of your explicit consent and to take steps at your request prior to entering a service agreement — specifically to respond to inquiries, prepare requested concept previews, deliver contracted digital services, and send opted-in <em>Direct Notes</em> emails.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              4. Retention Period
            </h2>
            <p className="mt-2">
              Inquiry records are retained for up to <strong className="text-[#0D0E0D]">24 months</strong> from your last interaction (or until you withdraw consent) and are securely deleted afterward, unless a longer period is required for active client engagements or legal compliance.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              5. Third-Party Sharing &amp; Zero Resale
            </h2>
            <p className="mt-2">
              Directmark Studio <strong className="text-[#0D0E0D]">never sells, rents, or trades</strong> personal data. Information is only accessible through standard infrastructure processors (such as website hosting and email delivery providers) bound by confidentiality and security obligations.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              6. Your Rights as a Data Subject (Sec. 16)
            </h2>
            <p className="mt-2">Under RA 10173, you have the right to:</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Be informed about how your personal data is collected and processed</li>
              <li>Access and obtain a copy of your personal data held by us</li>
              <li>Request correction or rectification of inaccurate details</li>
              <li>Object to processing or withdraw consent (including newsletter opt-out)</li>
              <li>Request erasure or blocking of your data where applicable</li>
              <li>File a complaint with the National Privacy Commission (privacy.gov.ph)</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              7. Security Measures &amp; Breach Protocol (Sec. 20)
            </h2>
            <p className="mt-2">
              All pages are served over encrypted HTTPS/SSL connections with restricted administrative access and minimal data storage. In the unlikely event of a personal data breach that requires notification under NPC rules, affected individuals and the NPC will be notified within <strong className="text-[#0D0E0D]">72 hours</strong> of discovery, together with remediation steps.
            </p>
          </section>

          <section id="cookies" className="scroll-mt-20 rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-6">
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              8. Cookie &amp; Essential Functional Storage Notice
            </h2>
            <p className="mt-2">
              This website uses only essential functional storage required to keep interactive demonstrations working smoothly on your device. We do <strong className="text-[#0D0E0D]">not</strong> fire invasive third-party advertising trackers or behavioral ad pixels without your prior consent.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0D0E0D]">
              9. Data Protection Contact
            </h2>
            <p className="mt-2">
              To exercise any right under RA 10173 or ask questions about this Privacy Policy, contact our Data Protection Officer at{" "}
              <a
                href={`mailto:${STUDIO_CONFIG.privacyEmail}`}
                className="font-semibold text-[#15803D] underline underline-offset-2"
              >
                {STUDIO_CONFIG.privacyEmail}
              </a>{" "}
              (Lipa City, Batangas, Philippines).
            </p>
          </section>
        </article>
      </main>

      <footer className="border-t border-[#E5E5E3] bg-[#F9F9F8] py-8">
        <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-3 px-4 text-xs text-[#525252] sm:flex-row sm:items-center sm:px-6">
          <p>© 2026 Directmark Studio. All rights reserved.</p>
          <div className="flex gap-5 font-semibold text-[#0D0E0D]">
            <Link href="/terms" className="hover:underline">Terms &amp; Disclaimers</Link>
            <Link href="/#contact" className="hover:underline">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
