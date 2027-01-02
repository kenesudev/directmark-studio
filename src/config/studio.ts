/**
 * Single source of truth for Directmark Studio contact details & commercial rates.
 *
 * Phase 1 (0–4 paying customers):
 *   Public contact is strictly Email (directmarkstudio@gmail.com) + Facebook Messenger.
 *   `viberNumber` is intentionally empty (`""`) so Directmark Studio's own Viber/phone CTAs stay hidden.
 *
 * After Customer #4:
 *   Swap `email` -> "hello@directmarkstudio.com",
 *   `privacyEmail` -> "privacy@directmarkstudio.com", and verify `directmarkstudio.com`.
 */
export const STUDIO_CONFIG = {
  name: "Directmark Studio",
  tagline: "Your direct mark online — verified, fast, and built to own.",
  handle: "@directmarkstudio",
  email: "directmarkstudio@gmail.com",
  privacyEmail: "directmarkstudio@gmail.com",
  // Intentionally empty for Phase 1 privacy-first contact (Email + Messenger only).
  viberNumber: "",
  messengerHandle: "directmarkstudio",
  messengerUrl: "https://m.me/directmarkstudio",
  socialUrl: "https://www.facebook.com/directmarkstudio",
  location: "Lipa City, Batangas · Serving Businesses Nationwide",
  shortLocation: "Lipa City, Batangas",
  hours: "Mon–Sat · Replies within 24 hrs",
  foundingRate: 6500,
  regularRate: 8500,
  foundingSlotsTotal: 3,
} as const;
