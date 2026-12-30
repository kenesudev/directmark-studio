/**
 * Single source of truth for Directmark Studio contact details & commercial rates.
 *
 * ₱0 UNTIL 4 CUSTOMERS:
 *   1. Before outreach: swap the TODO email, Viber number, Messenger handle, and social URL below.
 *   2. After Customer #4: swap `email` -> "hello@directmarkstudio.com",
 *      `privacyEmail` -> "privacy@directmarkstudio.com", and `publicDomainLabel` -> "directmarkstudio.com".
 */
export const STUDIO_CONFIG = {
  name: "Directmark Studio",
  tagline: "Your direct mark online — verified, fast, and built to own.",
  handle: "@directmarkstudio",
  // TODO: replace with active free studio Gmail before outreach; switch to hello@directmarkstudio.com after Customer #4
  email: "TODO_ACTIVE_STUDIO_GMAIL@gmail.com",
  // TODO: replace with active free studio Gmail before outreach; switch to privacy@directmarkstudio.com after Customer #4
  privacyEmail: "TODO_ACTIVE_STUDIO_GMAIL@gmail.com",
  // TODO: replace with real Viber number (E.164 format, e.g. "+639171234567") before outreach
  viberNumber: "+639000000000",
  // TODO: verify Facebook Page username before outreach
  messengerHandle: "directmarkstudio",
  messengerUrl: "https://m.me/directmarkstudio",
  // TODO: verify live Facebook or Instagram page URL before outreach
  socialUrl: "https://www.facebook.com/directmarkstudio",
  location: "Lipa City, Batangas · Serving Businesses Nationwide",
  shortLocation: "Lipa City, Batangas",
  hours: "Mon–Sat · Replies within 24 hrs",
  foundingRate: 6500,
  regularRate: 8500,
  foundingSlotsTotal: 3,
} as const;
