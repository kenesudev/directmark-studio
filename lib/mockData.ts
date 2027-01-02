import { STUDIO_CONFIG } from "@/src/config/studio";
import {
  CafeItem,
  CourtDefinition,
  CourtState,
  LoyaltyProfile,
  ResortAddOn,
  ResortSlotDefinition,
  ResortState,
} from "./types";

export const CAFE_DEMO_PIN = "1234";
export const RESORT_DEMO_PIN = "1234";
export const COURT_DEMO_PIN = "1234";
export const RESORT_OWNER_MASTER_PIN = "9999";

export const BRAND_CONTACT = STUDIO_CONFIG;

export const CAFE_CATEGORIES = [
  "All Items",
  "Iced Espresso",
  "Hot Pour-Over",
  "Non-Coffee & Matcha",
  "Pastries & Trays",
] as const;

export const INITIAL_CAFE_ITEMS: CafeItem[] = [
  {
    id: "spanish-latte",
    name: "Spanish Iced Latte",
    category: "Iced Espresso",
    description:
      "Double shot Lipa house blend over clear ice with velvety caramelized condensed milk.",
    price: 165,
    image: "/assets/cafe-spanish-latte.jpg",
    available: true,
    isDrink: true,
    featured: true,
    tag: "Bestseller",
  },
  {
    id: "barako-cold-brew",
    name: "Barako Cold Brew",
    category: "Iced Espresso",
    description:
      "18-hour slow-steeped Batangas Liberica served chilled over crystal ice. Dark cacao and crisp finish.",
    price: 150,
    image: "/assets/cafe-cold-brew.jpg",
    available: true,
    isDrink: true,
    tag: "Local Origin",
  },
  {
    id: "sea-salt-americano",
    name: "Sea Salt Cream Latte",
    category: "Iced Espresso",
    description:
      "Chilled espresso topped with lightly whipped Batangas sea salt cream foam.",
    price: 175,
    image: "/assets/cafe-sea-salt-latte.jpg",
    available: true,
    isDrink: true,
  },
  {
    id: "lipa-liberica-pourover",
    name: "Lipa Liberica Pour-Over",
    category: "Hot Pour-Over",
    description:
      "Single-origin Brgy. Talisay micro-lot brewed to order. Jackfruit aroma, syrupy body.",
    price: 145,
    image: "/assets/cafe-barako-pourover.jpg",
    available: true,
    isDrink: true,
    featured: true,
    tag: "Single Origin",
  },
  {
    id: "washed-benguet-v60",
    name: "Benguet Washed V60",
    category: "Hot Pour-Over",
    description:
      "Clean, floral filter cup with sweet mandarin acidity and brown sugar finish.",
    price: 160,
    image: "/assets/cafe-benguet-v60.jpg",
    available: false,
    isDrink: true,
    tag: "Micro-Lot",
  },
  {
    id: "ceremonial-oat-matcha",
    name: "Ceremonial Oat Matcha",
    category: "Non-Coffee & Matcha",
    description:
      "First-harvest Uji matcha hand-whisked over silky barista oat milk (included).",
    price: 185,
    image: "/assets/cafe-matcha.jpg",
    available: true,
    isDrink: true,
    oatIncluded: true,
    featured: true,
    tag: "House Favorite",
  },
  {
    id: "dirty-matcha-cloud",
    name: "Dirty Matcha Cloud",
    category: "Non-Coffee & Matcha",
    description:
      "Layered ceremonial matcha balanced with a single ristretto shot of house espresso.",
    price: 195,
    image: "/assets/cafe-dirty-matcha.jpg",
    available: true,
    isDrink: true,
  },
  {
    id: "barako-basque-cheesecake",
    name: "Barako Basque Cheesecake",
    category: "Pastries & Trays",
    description:
      "Caramelized burnt cheesecake infused with Lipa espresso cream. Served chilled.",
    price: 195,
    image: "/assets/cafe-cheesecake.jpg",
    available: true,
    isDrink: false,
    featured: true,
    tag: "Baked Daily",
  },
  {
    id: "croissant-box-4",
    name: "Artisan Croissant Box (3 pcs)",
    category: "Pastries & Trays",
    description:
      "Laminated French-butter croissants ideal for office meetings or weekend pasalubong.",
    price: 480,
    image: "/assets/cafe-croissant-box.jpg",
    available: true,
    isDrink: false,
    tag: "Group Tray",
  },
];

export const INITIAL_LOYALTY_PROFILES: LoyaltyProfile[] = [
  {
    phone: "09175550192",
    customerName: "Maria Santos",
    stamps: 6,
    totalRedeemed: 2,
  },
  {
    phone: "09184421034",
    customerName: "Paolo Reyes",
    stamps: 3,
    totalRedeemed: 1,
  },
];

export const RESORT_SLOTS: ResortSlotDefinition[] = [
  {
    id: "day_tour",
    label: "Day Tour",
    shortLabel: "Day Tour",
    hours: "8:00 AM – 5:00 PM",
    basePax: 12,
    description: "Private hot spring pool, dining gazebo, 1 day-room, videoke & Wi-Fi.",
  },
  {
    id: "night_swim",
    label: "Night Swim",
    shortLabel: "Night Swim",
    hours: "7:00 PM – 6:00 AM",
    basePax: 12,
    description: "Heated mineral pool, warm garden lighting, 2 air-conditioned rooms & grill.",
  },
  {
    id: "overnight",
    label: "22-Hr Overnight",
    shortLabel: "Overnight",
    hours: "2:00 PM – 12:00 PM Next Day",
    basePax: 12,
    description: "Exclusive whole-villa buyout: all 3 air-conditioned rooms, pool & kitchen.",
  },
  {
    id: "cottage",
    label: "Cottage / Gazebo Pass",
    shortLabel: "Cottage",
    hours: "8:00 AM – 5:00 PM",
    basePax: 6,
    description: "Open-air teak dining pavilion for intimate brunch, workcations, or photoshoots.",
  },
];

export const RESORT_ADDONS: ResortAddOn[] = [
  {
    id: "charcoal-grill",
    label: "Charcoal Grill Set",
    price: 300,
    description: "Includes stainless grill, 2 packs charcoal, tongs & fire starter.",
  },
  {
    id: "kitchen-lpg",
    label: "Kitchen LPG Stove Usage",
    price: 500,
    description: "Full cooking range, cookware, rice cooker & dishwashing station.",
  },
  {
    id: "early-checkin",
    label: "Early Check-in (+2 Hrs)",
    price: 1000,
    description: "Subject to prior slot clearance; confirmed immediately via Messenger.",
  },
];

function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function buildInitialResortState(): ResortState {
  const now = new Date();
  const addDays = (offset: number) => {
    const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    return formatDateKey(dt);
  };

  return {
    rates: {
      day_tour: 7500,
      night_swim: 8500,
      overnight: 14500,
      cottage: 1500,
      extraPaxRate: 250,
    },
    bookings: {
      [addDays(1)]: ["day_tour", "night_swim"],
      [addDays(2)]: ["overnight"],
      [addDays(4)]: ["day_tour"],
      [addDays(5)]: ["day_tour", "night_swim", "overnight", "cottage"],
      [addDays(7)]: ["night_swim"],
      [addDays(9)]: ["overnight"],
      [addDays(12)]: ["day_tour", "cottage"],
      [addDays(14)]: ["overnight"],
    },
    pendingBookings: {
      [addDays(3)]: ["night_swim"],
      [addDays(6)]: ["day_tour"],
    },
    verifiedPaymentAccount: {
      label: "Official Registered Account",
      accountName: "Casa Verde Private Villas (Demo Account)",
      reviewUrl: "https://www.google.com/maps/search/Casa+Verde+Lipa+City",
    },
  };
}

export const STUDIO_SOLUTIONS = [
  {
    num: "01",
    title: "See Your Own Site Before You Pay",
    description:
      "Send your social link and inspect a custom mobile preview built with your real photos and packages before committing a single peso.",
  },
  {
    num: "02",
    title: "Built for Philippine Resort Operations",
    description:
      "Day-Tour (8am–5pm), Night-Swim (7pm–6am), 22-Hr Overnight, and Cottage slots — not rigid foreign hotel software.",
  },
  {
    num: "03",
    title: "Official Anti-Scam Trust Shield",
    description:
      "One authentic Google Maps-linked hub with verified registered account notices and unique booking reference slips that beat fake pages.",
  },
  {
    num: "04",
    title: "Messenger- & Viber-Native Checkout",
    description:
      "Zero guest logins, zero app downloads, and zero credit-card drop-offs. Every quote or order lands cleanly inside your inbox in one tap.",
  },
];

export const WHO_WE_BUILD_FOR = [
  {
    title: "Private Resorts & Pool Villas",
    description:
      "Day-Tour, Night-Swim, 22-Hr Overnight, and cottage calendars paired with an Official Verified Booking Hub.",
  },
  {
    title: "Airbnbs & Staycations",
    description:
      "Direct repeat-guest websites with digital room guidebooks, Wi-Fi tap-to-copy, and house rules.",
  },
  {
    title: "Cafes & Restaurants",
    description:
      "Mobile QR menus, drink customizers, loyalty stamp cards, and direct Messenger/Viber pickup orders.",
  },
  {
    title: "Clinics, Salons & Event Venues",
    description:
      "Clean service catalogs, transparent pricing calculators, and fast direct inquiry flows.",
  },
];

export const DIGITAL_MICRO_OFFERS = [
  {
    name: "Verified Listing + Location Link",
    price: "₱499",
    cadence: "one-time / yr",
    turnaround: "~45 mins",
    desc: "Anti-scam /verified registry entry, Official Channels Lock & user-location directions link.",
  },
  {
    name: "Digital Menu + Printable QR PDF",
    price: "₱799",
    cadence: "one-time",
    turnaround: "~2 hrs",
    desc: "Mobile-first price list replacing blurry FB photos, plus print-ready QR PDF/PNG vector.",
  },
  {
    name: "Branded Official Link-in-Bio",
    price: "₱999",
    cadence: "one-time",
    turnaround: "~2 hrs",
    desc: "Official hub for social bios: rates, 1-tap Viber/Messenger, Waze pin & Review link.",
  },
  {
    name: "Google Maps Rescue + Review Link",
    price: "₱999",
    cadence: "one-time",
    turnaround: "~2 hrs",
    desc: "Remote pin/category optimization guide, custom /review redirect & printable QR PDF.",
  },
  {
    name: "Quick-Launch 1-Page Site",
    price: "₱1,499",
    cadence: "one-time",
    turnaround: "48 hrs",
    desc: "Editorial 1-page official site with gallery, rate card, directions & direct inquiry CTAs.",
  },
  {
    name: "Digital Event RSVP Micro-Site",
    price: "₱1,999",
    cadence: "one-time",
    turnaround: "48 hrs",
    desc: "Mobile debut, birthday, or wedding invite with RSVP form, schedule, attire & Waze pin.",
  },
];

export const STUDIO_PRICING_TIERS = [
  {
    id: "starter-site",
    badge: "Starter Site",
    name: "Starter Official Site",
    priceRange: "₱1,999 – ₱3,499",
    billing: "one-time",
    delivery: "3–4 days",
    target: "Single-unit Airbnbs, boutique cafes & solo clinics",
    popular: false,
    features: [
      "Multi-section editorial site: services, rates & gallery",
      "FAQ accordion & user-location commute/access card",
      "Official Channels Lock & 1-tap Messenger/Viber CTAs",
      "Free managed hosting link included (₱0/mo mandatory fee)",
    ],
  },
  {
    id: "direct-system",
    badge: "Most Popular",
    name: "Direct Booking System",
    priceRange: "₱4,999 – ₱8,500",
    billing: "one-time",
    delivery: "5–7 days",
    target: "Private resorts, villas, cafes & pickup kitchens",
    popular: true,
    features: [
      "Live Day/Night/Overnight calendar OR direct order builder",
      "Add-on toggles, group split calc & Official Channels Lock",
      "Phone-friendly owner dashboard with PIN access",
      "Free /verified listing & ₱0/mo mandatory hosting",
    ],
  },
  {
    id: "founding-partner",
    badge: "3 Slots Only",
    name: "Founding Partner Offer",
    priceRange: "₱6,500",
    billing: "Reg. ₱8,500 · one-time",
    delivery: "5–7 days",
    target: "Lipa, Laiya & Tagaytay venues (case study exchange)",
    popular: false,
    features: [
      "Complete Direct Booking Hub (same scope as ₱8,500)",
      "Free Featured Verified Directory listing for founding partners",
      "Priority build slot with direct Viber/Messenger support",
      "Optional .ics iCal sync & review link ready to connect",
    ],
  },
  {
    id: "flagship",
    badge: "Full Flagship",
    name: "Full Digital Flagship",
    priceRange: "₱10,500 – ₱16,500",
    billing: "one-time",
    delivery: "7–10 days",
    target: "Full-scale boutique resorts, hotels & cafe brands",
    popular: false,
    features: [
      "Multi-page architectural site & full booking/order engine",
      "Digital guidebook + quote estimator OR loyalty stamp card",
      "Local SEO & dynamic social sharing previews",
      "1-year .com domain registration & setup included",
    ],
  },
];

export const SPECIALIZED_INDUSTRY_HUBS = [
  {
    name: "Multi-Branch / Villa Compound Hub",
    price: "₱14,500 – ₱24,000",
    timeline: "10–14 days",
    desc: "Multi-unit availability switcher, branch-level rates/rules, shared phone /admin dashboard & centralized logs.",
  },
  {
    name: "Combo Multi-Revenue Hub",
    price: "₱12,500 – ₱18,500",
    timeline: "7–10 days",
    desc: "Unified platform combining 2 revenue engines (e.g., Resort + Pickleball Court or Resort + Events Hall).",
  },
  {
    name: "Events & Catering Quote Builder",
    price: "₱6,500 – ₱12,500",
    timeline: "6–8 days",
    desc: "Interactive pax slider, tiered catering packages, venue add-ons & instant Viber/Messenger quote slip.",
  },
  {
    name: "Sports Court & Open-Play Hub",
    price: "₱5,500 – ₱9,500",
    timeline: "5–7 days",
    desc: "Multi-court hourly grid, live open-play queue tracker, gear rentals & /admin court blocker.",
  },
  {
    name: "Accredited Tour & Van Transfer Hub",
    price: "₱4,999 – ₱8,500",
    timeline: "5–7 days",
    desc: "All-in transparent pricing, itinerary builders, vehicle/boat specs, accreditation badges & 1-tap dispatch.",
  },
  {
    name: "Car Rental & Van-for-Hire Estimator",
    price: "₱5,500 – ₱8,500",
    timeline: "5–7 days",
    desc: "Zone-based travel estimator, self-drive or with-driver rate options & direct booking slip.",
  },
  {
    name: "Service Hub (Broker / Clinic / Salon / Pet)",
    price: "₱4,999 – ₱7,500",
    timeline: "5–7 days",
    desc: "Filterable service or property selector, trust credentials, amortization/slot calc & booking slips.",
  },
  {
    name: "Home-Service & Auto Detailing Hub",
    price: "₱3,499 – ₱6,500",
    timeline: "4–5 days",
    desc: "Vehicle or unit size selector, package comparison matrix, dynamic quote builder & dispatch brief.",
  },
  {
    name: "Food / Cake Pre-Order Hub",
    price: "₱2,499 – ₱5,500",
    timeline: "3–5 days",
    desc: "Interactive item/flavor builder, daily capacity caps, pickup date selector & auto-formatted order summary.",
  },
  {
    name: "Digital Event RSVP Micro-Site",
    price: "₱1,999",
    timeline: "48 hrs",
    desc: "Shareable debut, birthday, or wedding invite with RSVP form, program schedule, attire & Waze pin.",
  },
  {
    name: "Branded Official Link-in-Bio Hub",
    price: "₱999",
    timeline: "~2 hrs",
    desc: "Fast, custom-branded replacement for generic bio links with Official Channels Lock & 1-tap Viber.",
  },
  {
    name: "Custom Local Business Hub",
    price: "Custom Quote",
    timeline: "Tailored",
    desc: "Don't see your industry? Hardware suppliers, tutoring centers, optical/dental clinics, logistics & more.",
  },
];

export const OPTIONAL_ADDONS = [
  {
    name: "Print-Ready QR Pack (PDF/PNG)",
    price: "Included / ₱500",
    note: "100% digital downloadable vector QR files for menus, reviews, Wi-Fi & verified links. Print locally anytime.",
  },
  {
    name: "Anti-Scam GBP & Bio Lockdown",
    price: "₱999 / ₱1,499",
    note: "₱999 add-on with any build · ₱1,499 standalone remote audit & Official Channels Lock.",
  },
  {
    name: "Airbnb / OTA .ics iCal Sync",
    price: "+₱2,500 – ₱3,500",
    note: "One-time setup syncing Airbnb, Agoda & Booking.com .ics feeds with zero ongoing server cost.",
  },
  {
    name: "Featured “Near Me” Spotlight",
    price: "+₱499 / mo",
    note: "Capped priority editorial placement per city & category on /verified for local traveler visibility.",
  },
  {
    name: "Seasonal Promo Refresh",
    price: "₱999 – ₱1,500",
    note: "One-off 24–48 hr banner, holiday rate, and social preview refresh — no monthly plan required.",
  },
  {
    name: "Custom Domain Setup",
    price: "₱400",
    note: "DNS mapping, SSL activation & email routing (+ registrar cost billed directly at cost).",
  },
];

export const DEMO_SHELF_PROTOTYPES = [
  {
    category: "Sports & Recreation",
    title: "Sports Court & Open-Play Hub",
    price: "₱5,500 – ₱9,500",
    desc: "Court-by-court hourly calendar for pickleball, badminton, and turf clubs.",
  },
  {
    category: "Transport",
    title: "Car & Van Rental Estimator",
    price: "₱5,500 – ₱8,500",
    desc: "NAIA transfer, bridal car, and tour van route calculator with direct booking slips.",
  },
  {
    category: "Home Bakery",
    title: "Custom Cake Pre-Order Hub",
    price: "₱2,499 – ₱5,500",
    desc: "Flavor picker, dedication notes, pickup windows, and daily batch caps.",
  },
  {
    category: "Celebrations",
    title: "Events & Catering Quote Builder",
    price: "₱6,500 – ₱12,500",
    desc: "Instant headcount, menu tier, and styling estimate sent straight to Viber.",
  },
  {
    category: "Invitations",
    title: "Digital Event RSVP Micro-Site",
    price: "₱1,999 – ₱3,499",
    desc: "Editorial mobile invite with schedule, attire guide, RSVP, and Maps pin.",
  },
];

export const FOUNDING_PARTNER_SLOTS = [
  {
    slot: "01 / 03 Available",
    focus: "Private Resort · Lipa / Tagaytay",
    rate: "₱6,500 Founding Partner Rate",
    perk: "Reg. ₱8,500 Direct Booking Hub + Free Featured /verified Listing",
  },
  {
    slot: "02 / 03 Available",
    focus: "Staycation / Villa",
    rate: "₱6,500 Founding Partner Rate",
    perk: "Reg. ₱8,500 Direct Booking Hub + Free Featured /verified Listing",
  },
  {
    slot: "03 / 03 Available",
    focus: "Cafe / Hospitality Venue",
    rate: "₱6,500 Founding Partner Rate",
    perk: "Reg. ₱8,500 Direct Booking Hub + Free Featured /verified Listing",
  },
];

export interface VerifiedDirectoryItem {
  id: string;
  name: string;
  city: "Lipa City" | "Tagaytay" | "Laiya" | "Pansol / Los Baños" | "Santo Tomas";
  category:
    | "Resorts & Villas"
    | "Cafes & Food"
    | "Sports Courts"
    | "Accredited Tours & Vans"
    | "Rentals & Services";
  status: "Concept Showcase" | "Founding Slot Open";
  summary: string;
  officialDomain?: string;
  lat: number;
  lng: number;
  href: string;
  ctaLabel: string;
}

export const VERIFIED_DIRECTORY_LISTINGS: VerifiedDirectoryItem[] = [
  {
    id: "casa-verde-lipa",
    name: "Casa Verde Private Villa",
    city: "Lipa City",
    category: "Resorts & Villas",
    status: "Concept Showcase",
    summary:
      "Day-Tour, Night-Swim, 22-Hr Overnight & Cottage calendar with Official Verified Booking Hub and Wi-Fi room guidebook.",
    officialDomain: "/demo/resort",
    lat: 13.9482,
    lng: 121.1745,
    href: "/demo/resort",
    ctaLabel: "Visit Official Demo Site",
  },
  {
    id: "kape-lipa-roastery",
    name: "Kape Lipa Roastery",
    city: "Lipa City",
    category: "Cafes & Food",
    status: "Concept Showcase",
    summary:
      "Commission-free mobile QR menu with live availability, drink customizer, and digital loyalty stamp card.",
    officialDomain: "/demo/cafe",
    lat: 13.9411,
    lng: 121.1631,
    href: "/demo/cafe",
    ctaLabel: "Visit Official Demo Site",
  },
  {
    id: "lipa-rally-court",
    name: "Lipa Rally Court Club",
    city: "Lipa City",
    category: "Sports Courts",
    status: "Concept Showcase",
    summary:
      "Covered pickleball & multi-use court reservations, live Open-Play queue, and equipment add-ons.",
    officialDomain: "/demo/court",
    lat: 13.9564,
    lng: 121.1602,
    href: "/demo/court",
    ctaLabel: "Visit Official Demo Site",
  },
  {
    id: "batangas-coastal-transfers",
    name: "Batangas Coastal Transfers & Tours",
    city: "Laiya",
    category: "Accredited Tours & Vans",
    status: "Concept Showcase",
    summary:
      "All-in transparent airport van transfers, island-hopping boat specs & LGU/DOT-aligned booking dispatch (sample listing).",
    officialDomain: "/start?package=Accredited%20Tour%20%26%20Van%20Transfer%20Hub",
    lat: 13.6819,
    lng: 121.3974,
    href: "/start",
    ctaLabel: "Preview Tour Hub Setup",
  },
  {
    id: "slot-01",
    name: "Founding Partner Slot 01 / 03",
    city: "Tagaytay",
    category: "Resorts & Villas",
    status: "Founding Slot Open",
    summary:
      "₱6,500 Founding Partner Rate (Reg. ₱8,500 Direct Booking Hub) + Free Featured /verified Listing & priority turnaround.",
    lat: 14.1153,
    lng: 120.9621,
    href: "/start",
    ctaLabel: "Claim Founding Slot",
  },
  {
    id: "slot-02",
    name: "Founding Partner Slot 02 / 03",
    city: "Laiya",
    category: "Resorts & Villas",
    status: "Founding Slot Open",
    summary:
      "₱6,500 Founding Partner Rate (Reg. ₱8,500 Direct Booking Hub) + Free Featured /verified Listing & priority turnaround.",
    lat: 13.6819,
    lng: 121.3974,
    href: "/start",
    ctaLabel: "Claim Founding Slot",
  },
  {
    id: "slot-03",
    name: "Founding Partner Slot 03 / 03",
    city: "Santo Tomas",
    category: "Cafes & Food",
    status: "Founding Slot Open",
    summary:
      "₱6,500 Founding Partner Rate (Reg. ₱8,500 Direct Booking Hub) + Free Featured /verified Listing & priority turnaround.",
    lat: 14.1079,
    lng: 121.1414,
    href: "/start",
    ctaLabel: "Claim Founding Slot",
  },
];

export const STUDIO_FAQS = [
  {
    q: "Are there mandatory monthly fees?",
    a: "No. Every package is a transparent one-time build with a free managed hosting link and self-serve owner controls at ₱0/mo mandatory cost. Optional Starter Care (₱399/mo · ₱1,077/qtr) and Growth Care (₱799/mo · ₱2,157/qtr) plans are strictly opt-in with zero lock-in.",
  },
  {
    q: "Can I update rates, dates, or sold-out items from my phone?",
    a: "Yes. Booking and ordering systems include a clean, PIN-protected owner dashboard designed for smartphones so you can hold/block dates, adjust rates, or mark items sold out in seconds.",
  },
  {
    q: "Do I need a .com or .ph domain right away?",
    a: "Not at all. Every package launches with a fast, free managed hosting link. When you are ready for a custom domain, .com registration (Year 1) is included in Full Digital Flagship, while .com on lower tiers and all .ph domains are billed strictly at cost.",
  },
  {
    q: "How does this protect my guests from fake Facebook pages?",
    a: "Your official website gives guests one authentic, verified destination linked from Google Maps, your social bios, and the Directmark Verified Directory (/verified) — displaying locked official account names and unique reference slips before they send any reservation.",
  },
  {
    q: "Do my guests need to create an account or download an app?",
    a: "Never. Everything works instantly inside any mobile browser and hands off a clean, itemized booking or order summary straight to your Messenger or Viber in one tap.",
  },
  {
    q: "What happens after I submit a preview request?",
    a: "We review your Facebook, Instagram, or listing link and prepare a tailored mobile preview using your real photos and packages within 24–48 hours — before you spend a single peso.",
  },
];

export const LIPA_FOOD_DIRECTORY = [
  {
    name: "Lomi King Batangas (Brgy. Dagatan)",
    category: "Local Lomi House",
    distance: "4 mins away",
    hours: "7:00 AM – 8:00 PM",
    phone: "0917-204-8812",
  },
  {
    name: "7-Eleven & Alfamart — Dagatan Junction",
    category: "Convenience Store",
    distance: "3 mins away",
    hours: "Open 24 Hours",
    phone: "Direct walk/trike",
  },
  {
    name: "Kape Lipa Roastery",
    category: "Specialty Coffee & Pastries",
    distance: "8 mins away",
    hours: "7:00 AM – 10:00 PM",
    phone: "0917-882-3310",
  },
  {
    name: "Kuya Jun Tube Ice & Charcoal Depot",
    category: "Ice & Grill Supplies",
    distance: "5 mins away",
    hours: "6:00 AM – 9:00 PM",
    phone: "0928-615-0944",
  },
];

/* ==================== COURT DEMO SEED DATA ==================== */

export const COURT_LIST: CourtDefinition[] = [
  {
    id: "court-1",
    name: "Court 01 · Covered Pickleball",
    shortName: "Court 01",
    surface: "Pro Cushion Acrylic",
    type: "Covered Pickleball",
  },
  {
    id: "court-2",
    name: "Court 02 · Covered Pickleball",
    shortName: "Court 02",
    surface: "Pro Cushion Acrylic",
    type: "Covered Pickleball",
  },
  {
    id: "court-3",
    name: "Court 03 · Multi-Use Badminton / Pickleball",
    shortName: "Court 03",
    surface: "Matte Sport Court",
    type: "Multi-Use Court",
  },
];

export const COURT_HOURS = [
  "06:00",
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
] as const;

export function isPrimeCourtHour(hour: string): boolean {
  const h = Number(hour.split(":")[0]);
  return h >= 17;
}

export function formatCourtHourLabel(hour: string): string {
  const h = Number(hour.split(":")[0]);
  const suffix = h >= 12 ? "PM" : "AM";
  const hr12 = h % 12 === 0 ? 12 : h % 12;
  return `${hr12}:00 ${suffix}`;
}

export function buildInitialCourtState(): CourtState {
  const now = new Date();
  const keyFor = (offset: number, courtId: string) => {
    const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    return `${formatDateKey(dt)}__${courtId}`;
  };

  return {
    dayRate: 450,
    primeRate: 550,
    slotStatuses: {
      [keyFor(0, "court-1")]: {
        "07:00": "booked",
        "08:00": "booked",
        "17:00": "pending",
        "18:00": "booked",
        "19:00": "booked",
      },
      [keyFor(0, "court-2")]: {
        "09:00": "booked",
        "18:00": "pending",
        "20:00": "booked",
      },
      [keyFor(1, "court-1")]: {
        "16:00": "pending",
        "19:00": "booked",
      },
      [keyFor(1, "court-3")]: {
        "17:00": "booked",
        "18:00": "booked",
      },
    },
    openPlay: {
      title: "Evening Open-Play Queue",
      hours: "6:00 PM – 9:00 PM",
      feePerPlayer: 180,
      cap: 16,
      filled: 10,
    },
    equipment: [
      {
        id: "carbon-paddle",
        name: "Carbon Paddle",
        price: 100,
        unit: "per paddle",
        available: true,
      },
      {
        id: "pro-ball-tube",
        name: "Pro Ball Tube",
        price: 80,
        unit: "per tube (3 balls)",
        available: true,
      },
    ],
  };
}

