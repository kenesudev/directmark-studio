export function getSiteOrigin(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export interface OgImageParams {
  title: string;
  subtitle?: string;
  badge?: string;
  theme?: "light" | "dark";
}

export function buildOgImageUrl(params: OgImageParams): string {
  const sp = new URLSearchParams();
  sp.set("title", params.title);
  if (params.subtitle) sp.set("subtitle", params.subtitle);
  if (params.badge) sp.set("badge", params.badge);
  if (params.theme) sp.set("theme", params.theme);
  return `/api/og?${sp.toString()}`;
}
