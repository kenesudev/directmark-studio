export interface CaseStudyBlueprint {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  location: string;
  category: string;
  heroImage: string;
  liveDemoHref: string;
  adminDemoHref: string;
  beforeProblem: {
    heading: string;
    points: string[];
  };
  whatWeBuilt: {
    heading: string;
    points: string[];
  };
  illustrativeOutcomes: {
    metric: string;
    label: string;
    note: string;
  }[];
  disclaimer: string;
}

export const CASE_STUDIES: Record<string, CaseStudyBlueprint> = {
  "casa-verde-villa": {
    slug: "casa-verde-villa",
    badge: "Concept Showcase Blueprint",
    title: "Casa Verde Private Villa — Direct Booking & Verified Hub",
    subtitle:
      "How an independent Lipa private pool villa replaces repetitive DM inquiries, 15% booking commissions, and fake-page anxiety with one mobile-first official hub.",
    location: "Brgy. Dagatan, Lipa City, Batangas",
    category: "Private Resort & Pool Villa",
    heroImage: "/assets/resort-pool-hero.jpg",
    liveDemoHref: "/demo/resort",
    adminDemoHref: "/demo/resort/admin",
    beforeProblem: {
      heading: "01 · The Before Problem",
      points: [
        "Repetitive “Available pa po this Saturday?” messages stacked in Messenger while guests booked faster competitors.",
        "Foreign hotel software couldn’t handle Philippine Day-Tour (8am–5pm), Night-Swim (7pm–6am), 22-Hr Overnight, and Cottage passes.",
        "Guests hesitated before transferring deposits because of rising fake Facebook resort pages across Batangas and Tagaytay.",
        "Returning guests kept rebooking through third-party apps that silently charged 14%–16% service fees every stay.",
      ],
    },
    whatWeBuilt: {
      heading: "02 · What We Built",
      points: [
        "4-Slot Live Availability Calendar with Open (green), Pending / On Hold (amber), and Booked (red) status dots.",
        "Instant Direct Rate & 50% Deposit Calculator covering base pax, extra heads, and optional grill/kitchen/early check-in add-ons.",
        "Official Verified Booking Hub modal displaying locked registered payment-name verification and unique booking reference slips.",
        "In-Villa Digital Guest Guidebook with tap-to-copy Wi-Fi credentials, house rules, local Lipa food guide, and DIRECT10 repeat-guest standee.",
        "PIN-protected smartphone Owner Controls (/admin) with a separate Owner Master PIN locking payment details from daily staff date-blocking.",
      ],
    },
    illustrativeOutcomes: [
      {
        metric: "0%",
        label: "Direct Booking Commission",
        note: "Illustrative target vs. 15% OTA platform fees",
      },
      {
        metric: "~3 sec",
        label: "Guest Rate & Date Check",
        note: "Replaces multi-hour DM ping-pong",
      },
      {
        metric: "₱0/mo",
        label: "Mandatory Monthly Software Fee",
        note: "Self-serve phone /admin included",
      },
      {
        metric: "100%",
        label: "Owner-Controlled Channel",
        note: "Direct Messenger & Viber booking handoff",
      },
    ],
    disclaimer:
      "Concept Showcase Blueprint: Casa Verde Private Villa is a fictional demonstration designed by Directmark Studio to illustrate deliverables and operational outcomes. Real Founding Partner case studies will be published here with verified client metrics after launch.",
  },
};

export function getCaseStudyBySlug(slug: string): CaseStudyBlueprint | null {
  return CASE_STUDIES[slug] ?? null;
}

export function getAllCaseStudySlugs(): string[] {
  return Object.keys(CASE_STUDIES);
}
