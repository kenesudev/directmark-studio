import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewResortApp } from "@/components/preview/PreviewResortApp";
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
  return {
    title: `${config.propertyName} — Private Concept Preview | Directmark Studio`,
    description: `${config.tagline} in ${config.location}. Unlisted direct booking & Official Verified Hub preview prepared by Directmark Studio.`,
    robots: { index: false, follow: false },
    openGraph: {
      title: `${config.propertyName} — Direct Booking Preview`,
      description: config.preparedForNote,
      type: "website",
      locale: "en_PH",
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
