import type { Metadata } from "next";
import { VerifyScamCheckerApp } from "@/components/verify/VerifyScamCheckerApp";
import { buildOgImageUrl } from "@/lib/siteUrl";

const ogImg = buildOgImageUrl({
  title: "Check Before You Pay — 30-Sec Scam Checker",
  subtitle:
    "Verify official domains, payment names, pricing & registry records before sending any staycation deposit.",
  badge: "ANTI-SCAM AUDIT",
  theme: "light",
});

export const metadata: Metadata = {
  title: "Check Before You Pay — Directmark Studio",
  description:
    "30-second interactive 5-point anti-scam risk audit and direct registry lookup to spot fake resort Facebook pages.",
  openGraph: {
    title: "Check Before You Pay — Directmark Studio",
    description:
      "Interactive 5-point scam audit and Directmark Verified registry lookup.",
    images: [{ url: ogImg, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImg],
  },
};

export default function VerifyPage() {
  return <VerifyScamCheckerApp />;
}
