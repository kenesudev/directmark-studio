import type { Metadata } from "next";
import { OnboardingChecklistApp } from "@/components/onboarding/OnboardingChecklistApp";
import { buildOgImageUrl } from "@/lib/siteUrl";

const ogImg = buildOgImageUrl({
  title: "Client Asset Drop Checklist",
  subtitle:
    "Prepare your logo, photos, rates, official channels & Waze pin to launch in 3–5 days.",
  badge: "ONBOARDING",
  theme: "light",
});

export const metadata: Metadata = {
  title: "Client Asset Drop Checklist — Directmark Studio",
  description:
    "Interactive 1-page checklist covering logo, photos, rates, Official Channels Lock, Google Maps pin, and Asset-First policy.",
  openGraph: {
    title: "Client Asset Drop Checklist — Directmark Studio",
    description:
      "Share your launch assets once so we can ship your official site in 3–5 business days.",
    images: [{ url: ogImg, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImg],
  },
};

export default function OnboardingPage() {
  return <OnboardingChecklistApp />;
}
