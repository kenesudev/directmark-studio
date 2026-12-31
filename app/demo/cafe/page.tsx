import type { Metadata } from "next";
import { CafeDemoApp } from "@/components/cafe/CafeDemoApp";
import { buildOgImageUrl } from "@/lib/siteUrl";

const ogImg = buildOgImageUrl({
  title: "Kape Lipa Roastery",
  subtitle:
    "Mobile QR menu, drink customizer, digital loyalty stamp card & 1-tap Messenger order slip.",
  badge: "CAFE DEMO",
  theme: "light",
});

export const metadata: Metadata = {
  title: "Kape Lipa Roastery — Live QR Menu & Direct Order Demo",
  description:
    "Interactive specialty cafe QR menu with customizer sheet, digital loyalty stamp card, and Messenger/Viber order summary built by Directmark Studio.",
  openGraph: {
    title: "Kape Lipa Roastery — Direct QR Menu Demo",
    description:
      "Direct pricing, drink customizer, loyalty stamp card & 1-tap Messenger/Viber order summary.",
    images: [{ url: ogImg, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImg],
  },
};

export default function CafeDemoPage() {
  return <CafeDemoApp />;
}
