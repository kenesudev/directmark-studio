import type { Metadata } from "next";
import { DonkitoPreviewApp } from "@/components/preview/donkito/DonkitoPreviewApp";
import { buildOgImageUrl } from "@/lib/siteUrl";

const ogImg = buildOgImageUrl({
  title: "Donkito Resort — Private Pool & Glass Hall in Lipa",
  subtitle:
    "Custom preview hub with dual-mode stay & events estimator, live calendar, and verified Lipa City channels.",
  badge: "PRIVATE PREVIEW",
  theme: "light",
});

export const metadata: Metadata = {
  title: "Donkito Resort — Private Preview Hub (Lipa City, Batangas)",
  description:
    "Custom unlisted mobile preview built for Donkito Resort (Lalamunan St., Lipa City, Batangas). Sample rates editable in /admin.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Donkito Resort — Private Pool & Glass Hall in Lipa",
    description:
      "Dual-mode booking & glass hall events estimator · Lipa City, Batangas.",
    images: [{ url: ogImg, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImg],
  },
};

export default function DonkitoPreviewPage() {
  return <DonkitoPreviewApp />;
}
