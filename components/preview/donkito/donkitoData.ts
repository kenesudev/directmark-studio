export const DONKITO_DEMO_PIN = "1234";

export const DONKITO_FACTS = {
  name: "Donkito Resort",
  address: "Lalamunan St., Lipa City, 4217 Batangas",
  shortLocation: "Lipa City, Batangas",
  phoneDisplay: "+63 905 449 4035",
  phoneE164: "+639054494035",
  viberUrl: "viber://chat?number=%2B639054494035",
  telUrl: "tel:+639054494035",
  facebookUrl: "https://www.facebook.com/people/Donkito-Resort/61575555355517/",
  facebookLabel: "Donkito Resort (Official)",
  googleMapsRating: "4.3 / 5 on Google Maps",
  coords: {
    lat: 13.9411,
    lng: 121.1631,
    label: "Donkito Resort · Lalamunan St., Lipa City",
  },
  extraGuestRate: 250,
  googleReviewUrl:
    "https://www.google.com/maps/search/Donkito+Resort+Lalamunan+St+Lipa+City+Batangas",
} as const;

export const DONKITO_SPACES = [
  {
    id: "pool",
    num: "01",
    title: "LED Night Pool & Jacuzzi",
    desc: "Illuminated rectangular swimming pool with fountain jets, color-changing underwater LED lights & adjacent circular jacuzzi.",
    image: "/assets/donkito-hero-pool.jpg",
    alt: "Donkito Resort illuminated swimming pool, circular jacuzzi and glass pavilion at dusk",
  },
  {
    id: "hall",
    num: "02",
    title: "Glass-Walled Chandelier Hall (Up to 100 Pax)",
    desc: "Floor-to-ceiling glass function pavilion with chandeliers, raised stage area, buffet space & banquet seating.",
    image: "/assets/donkito-glass-hall.jpg",
    alt: "White glass-walled chandelier indoor function hall set for an 18th debut banquet",
  },
  {
    id: "rooms",
    num: "03",
    title: "New Bunk-Bed Staycation Rooms",
    desc: "Clean tiled air-conditioned group rooms fitted with modern metal double-deck bunk beds & fresh linens.",
    image: "/assets/donkito-bunk-room.jpg",
    alt: "Clean tiled staycation bedroom with modern double-deck bunk beds",
  },
  {
    id: "garden",
    num: "04",
    title: "Landscaped Garden & Poolside Deck",
    desc: "Pebbled pool terrace with overhead shade sail canopy, floodlights & tropical Batangas lawn for lounging.",
    image: "/assets/donkito-garden-deck.jpg",
    alt: "Landscaped Batangas tropical garden and covered poolside deck",
  },
] as const;

export const DONKITO_CELEBRATIONS = [
  {
    title: "18th Debuts · Glass Hall",
    subtitle: "Up to 100 seated guests · Chandelier pavilion & stage",
    image: "/assets/donkito-glass-hall.jpg",
  },
  {
    title: "80th Birthdays · Banquet Setup",
    subtitle: "Dedicated catering flow, air-conditioned comfort & parking",
    image: "/assets/donkito-hero-pool.jpg",
  },
  {
    title: "Family Reunions · Poolside",
    subtitle: "Exclusive pool deck, jacuzzi & bunk-bed overnight stays",
    image: "/assets/donkito-garden-deck.jpg",
  },
] as const;

export type DonkitoMode = "stay" | "events";

export type DonkitoPackageId =
  | "day_tour"
  | "night_swim"
  | "overnight"
  | "intimate_event"
  | "full_debut";

export type DonkitoDateStatus = "available" | "pending" | "booked";

export interface DonkitoPackageDef {
  id: DonkitoPackageId;
  mode: DonkitoMode;
  label: string;
  duration: string;
  basePax: number;
  maxPax: number;
  defaultRate: number;
  description: string;
}

export const DONKITO_PACKAGES: DonkitoPackageDef[] = [
  {
    id: "day_tour",
    mode: "stay",
    label: "Day Tour",
    duration: "8:00 AM – 5:00 PM",
    basePax: 20,
    maxPax: 35,
    defaultRate: 8500,
    description: "9-hour exclusive pool, jacuzzi, shaded deck & day-room access.",
  },
  {
    id: "night_swim",
    mode: "stay",
    label: "Night Swim",
    duration: "6:00 PM – 11:00 PM",
    basePax: 20,
    maxPax: 35,
    defaultRate: 9500,
    description: "5-hour LED-illuminated night pool, jacuzzi & perimeter floodlights.",
  },
  {
    id: "overnight",
    mode: "stay",
    label: "22-Hr Overnight Exclusive",
    duration: "2:00 PM – 12:00 NN Next Day",
    basePax: 20,
    maxPax: 35,
    defaultRate: 15500,
    description: "Whole-resort buyout: pool, jacuzzi, bunk-bed rooms & shaded deck.",
  },
  {
    id: "intimate_event",
    mode: "events",
    label: "Intimate Celebration Package",
    duration: "5 hrs hall + pool access",
    basePax: 50,
    maxPax: 80,
    defaultRate: 18000,
    description: "Glass-walled chandelier hall, poolside lawn & banquet prep area.",
  },
  {
    id: "full_debut",
    mode: "events",
    label: "Full Debut / Milestone Package",
    duration: "8 hrs hall + stage + pool + prep room",
    basePax: 100,
    maxPax: 130,
    defaultRate: 28000,
    description: "Complete glass pavilion, raised stage, chandelier hall & pool access.",
  },
];

export interface DonkitoAddOnDef {
  id: string;
  label: string;
  price: number;
  unitLabel: string;
}

export const DONKITO_ADDONS: DonkitoAddOnDef[] = [
  { id: "videoke", label: "Videoke & Sound System", price: 1500, unitLabel: "+₱1,500" },
  { id: "kitchen", label: "Full Kitchen & Griller Access", price: 1000, unitLabel: "+₱1,000" },
  { id: "tables", label: "Extra Tables & Chairs Set", price: 1200, unitLabel: "+₱1,200" },
  { id: "corkage", label: "Catering / Lechon Corkage", price: 1500, unitLabel: "+₱1,500" },
  { id: "extension", label: "Early Check-In / Extension", price: 1000, unitLabel: "+₱1,000/hr" },
  { id: "parking", label: "Free On-Site Parking", price: 0, unitLabel: "₱0 Included" },
];

export interface DonkitoRequestItem {
  id: string;
  guestName: string;
  phone: string;
  dateKey: string;
  packageLabel: string;
  pax: number;
  estimate: number;
  status: "pending" | "confirmed" | "completed";
}

export interface DonkitoState {
  rates: Record<DonkitoPackageId, number>;
  extraGuestRate: number;
  dateStatuses: Record<string, DonkitoDateStatus>;
  requests: DonkitoRequestItem[];
}

function fmtKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function buildInitialDonkitoState(): DonkitoState {
  const now = new Date();
  const offset = (days: number) =>
    fmtKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() + days));

  return {
    rates: {
      day_tour: 8500,
      night_swim: 9500,
      overnight: 15500,
      intimate_event: 18000,
      full_debut: 28000,
    },
    extraGuestRate: 250,
    dateStatuses: {
      [offset(1)]: "booked",
      [offset(2)]: "booked",
      [offset(4)]: "pending",
      [offset(6)]: "booked",
      [offset(8)]: "pending",
      [offset(10)]: "booked",
    },
    requests: [
      {
        id: "req-101",
        guestName: "Clarisse Mendoza",
        phone: "0917-555-0148",
        dateKey: offset(4),
        packageLabel: "22-Hr Overnight Exclusive",
        pax: 22,
        estimate: 17500,
        status: "pending",
      },
      {
        id: "req-102",
        guestName: "Rafael Villanueva",
        phone: "0918-555-0193",
        dateKey: offset(6),
        packageLabel: "Full Debut / Milestone Package",
        pax: 100,
        estimate: 29500,
        status: "confirmed",
      },
      {
        id: "req-103",
        guestName: "Tricia Santos",
        phone: "0920-555-0172",
        dateKey: offset(-2),
        packageLabel: "Day Tour",
        pax: 18,
        estimate: 9500,
        status: "completed",
      },
    ],
  };
}
