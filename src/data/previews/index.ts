/**
 * Private Client Preview Engine Registry
 *
 * To spin up a new unlisted prospect preview in ~2 minutes:
 *  1. Duplicate `villa-amara-lipa.json` -> `<your-slug>.json` in this folder.
 *  2. Swap in the prospect's public FB/IG details, rates, location, and promo code.
 *  3. Import & add it to `PREVIEW_REGISTRY` below.
 *  4. Push to GitHub -> Vercel auto-deploys `/preview/<your-slug>`.
 */

import villaAmaraLipa from "./villa-amara-lipa.json";
import { ResortPreviewConfig } from "./types";

export const PREVIEW_REGISTRY: Record<string, ResortPreviewConfig> = {
  "villa-amara-lipa": villaAmaraLipa as unknown as ResortPreviewConfig,
};

export function getPreviewBySlug(slug: string): ResortPreviewConfig | null {
  return PREVIEW_REGISTRY[slug] ?? null;
}

export function getAllPreviewSlugs(): string[] {
  return Object.keys(PREVIEW_REGISTRY);
}
