import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewResortApp } from "@/components/preview/PreviewResortApp";
import { buildOgImageUrl } from "@/lib/siteUrl";
import {
  getAllPreviewSlugs,
  getPreviewBySlug,
} from "@/src/data/previews";

export function generateStaticParams() {
  return getAllPreviewSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const config = getPreviewBySlug(slug);
  if (!config) {
    return {
      title: "Preview Not Found — Directmark Studio",
      robots: { index: false, follow: false },
    };
  }
  const ogImg = buildOgImageUrl({
    title: config.propertyName,
    subtitle: config.preparedForNote,
    badge: "PRIVATE PREVIEW",
    theme: "dark",
  });
  return {
    title: `${config.propertyName} — Private Concept Preview | Directmark Studio`,
    description: `${config.tagline} in ${config.location}. Unlisted direct booking & Official Verified Hub preview prepared by Directmark Studio.`,
    robots: { index: false, follow: false },
    openGraph: {
      title: `${config.propertyName} — Direct Booking Preview`,
      description: config.preparedForNote,
      type: "website",
      locale: "en_PH",
      images: [{ url: ogImg, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      images: [ogImg],
    },
  };
}

export default async function PreviewSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = getPreviewBySlug(slug);
  if (!config) notFound();
  return <PreviewResortApp config={config} />;
}
