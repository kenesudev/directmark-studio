import type { Metadata } from "next";
import { StartIntakeApp } from "@/components/start/StartIntakeApp";
import { buildOgImageUrl } from "@/lib/siteUrl";

const ogImg = buildOgImageUrl({
  title: "Start Your Free Mobile Preview in 60 Seconds",
  subtitle:
    "Pick your business type, goal & timeline to generate an instant Viber or Messenger brief.",
  badge: "GUIDED INTAKE",
  theme: "light",
});

export const metadata: Metadata = {
  title: "Start Your Free Preview — Directmark Studio",
  description:
    "60-second guided project intake generating a clean Viber or Messenger brief for your custom Directmark Studio preview.",
  openGraph: {
    title: "Start Your Free Preview — Directmark Studio",
    description:
      "60-second guided intake for resorts, cafes, sports courts, tour operators & local businesses.",
    images: [{ url: ogImg, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImg],
  },
};

export default function StartPage() {
  return <StartIntakeApp />;
}
