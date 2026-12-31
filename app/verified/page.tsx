import type { Metadata } from "next";
import { VerifiedDirectoryApp } from "@/components/verified/VerifiedDirectoryApp";
import { buildOgImageUrl } from "@/lib/siteUrl";

const ogImg = buildOgImageUrl({
  title: "Directmark Verified Directory",
  subtitle:
    "Look up authentic, commission-free direct websites and spot fake resort pages in 15 seconds.",
  badge: "VERIFIED REGISTRY",
  theme: "light",
});

export const metadata: Metadata = {
  title: "Verified Directory — Directmark Studio",
  description:
    "Look up authentic, commission-free direct websites for resorts, villas, cafes, and sports courts built by Directmark Studio.",
  openGraph: {
    title: "Directmark Verified Directory",
    description:
      "0%-commission direct business directory & 15-second anti-scam checklist.",
    images: [{ url: ogImg, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImg],
  },
};

export default function VerifiedDirectoryPage() {
  return <VerifiedDirectoryApp />;
}
