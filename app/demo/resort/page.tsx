import type { Metadata } from "next";
import { ResortDemoApp } from "@/components/resort/ResortDemoApp";
import { buildOgImageUrl } from "@/lib/siteUrl";

const ogImg = buildOgImageUrl({
  title: "Casa Verde Private Villa",
  subtitle:
    "Day-Tour, Night-Swim, 22-Hr Overnight & Cottage calendar with Official Verified Booking Hub.",
  badge: "RESORT DEMO",
  theme: "light",
});

export const metadata: Metadata = {
  title: "Casa Verde Private Villa — Official Verified Direct Booking Demo",
  description:
    "Official Verified booking hub with Day Tour, Night Swim, 22-Hr Overnight & Cottage calendar plus zero-commission digital guest guidebook.",
  openGraph: {
    title: "Casa Verde Private Villa — Direct Booking Demo",
    description:
      "Live slot availability, 50% deposit quote calculator, and Wi-Fi room guidebook.",
    images: [{ url: ogImg, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImg],
  },
};

export default function ResortDemoPage() {
  return <ResortDemoApp />;
}
