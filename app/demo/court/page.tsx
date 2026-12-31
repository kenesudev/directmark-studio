import type { Metadata } from "next";
import { CourtDemoApp } from "@/components/court/CourtDemoApp";
import { buildOgImageUrl } from "@/lib/siteUrl";

const ogImage = buildOgImageUrl({
  title: "Lipa Rally Court Club",
  subtitle:
    "Hourly covered pickleball court booking, live Open-Play queue & equipment add-ons.",
  badge: "SPORTS COURT DEMO",
  theme: "light",
});

export const metadata: Metadata = {
  title: "Lipa Rally Court Club — Live Sports Court Booking Demo",
  description:
    "Interactive covered pickleball & multi-use court reservation hub with live Open-Play queue, equipment rentals, and PIN-protected owner controls.",
  openGraph: {
    title: "Lipa Rally Court Club — Direct Court Booking Demo",
    description:
      "Hourly slots, live Open-Play queue & 1-tap Messenger/Viber booking slips.",
    images: [{ url: ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage],
  },
};

export default function CourtDemoPage() {
  return <CourtDemoApp />;
}
