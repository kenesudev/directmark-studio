import {
  CafeItem,
  LoyaltyProfile,
  ResortAddOn,
  ResortSlotDefinition,
  ResortState,
} from "./types";

export const CAFE_DEMO_PIN = "1234";
export const RESORT_DEMO_PIN = "1234";

export const BRAND_CONTACT = {
  name: "Directmark Studio",
  tagline: "Your direct mark online — verified, fast, and built to own.",
  handle: "@directmarkstudio",
  domain: "directmarkstudio.com",
  email: "hello@directmarkstudio.com",
  privacyEmail: "privacy@directmarkstudio.com",
  messengerHandle: "directmarkstudio",
  location: "Lipa City, Batangas · Serving Businesses Nationwide",
  hours: "Mon–Sat · Replies within 24 hrs",
};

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
      "18-hour slow-steeped Batangas Liberica with dark cacao, roasted almond, and crisp finish.",
    price: 150,
    image: "/assets/cafe-barako-pourover.jpg",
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
    image: "/assets/cafe-spanish-latte.jpg",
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
    image: "/assets/cafe-barako-pourover.jpg",
    available: false,
    isDrink: true,
    tag: "Micro-Lot",
  },
  {
    id: "ceremonial-oat-matcha",
    name: "Ceremonial Oat Matcha",
    category: "Non-Coffee & Matcha",
    description:
      "First-harvest Uji matcha hand-whisked over silky steamed or iced barista oat milk.",
    price: 185,
    image: "/assets/cafe-matcha.jpg",
    available: true,
    isDrink: true,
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
    image: "/assets/cafe-matcha.jpg",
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
    name: "Artisan Croissant Box (4 pcs)",
    category: "Pastries & Trays",
    description:
      "Laminated French-butter croissants ideal for office meetings or weekend pasalubong.",
    price: 480,
    image: "/assets/cafe-cheesecake.jpg",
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
  };
}

export const STUDIO_SOLUTIONS = [
  {
    num: "01",
    title: "Official Verified Presence",
    description:
      "One authentic link for Google Maps, Instagram, and Facebook bio that protects guests from cloned or imposter pages.",
  },
  {
    num: "02",
    title: "Live Day-Tour, Night-Swim & Overnight Calendars",
    description:
      "Guests check real dates and transparent rates instantly instead of waiting on repetitive “Available pa po?” messages.",
  },
  {
    num: "03",
    title: "Commission-Free Repeat Bookings",
    description:
      "Convert social and returning guests directly and stop losing 15%–30% to booking platforms and delivery apps.",
  },
  {
    num: "04",
    title: "Simple Phone-First Control",
    description:
      "Block dates, update rates, or mark items sold out in seconds from your phone with no technical skills needed.",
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

export const STUDIO_PRICING_TIERS = [
  {
    id: "quick-launch",
    badge: "Quick Launch",
    name: "Quick Launch",
    priceRange: "₱999 – ₱1,499",
    billing: "one-time",
    delivery: "48 hrs",
    target: "Single-unit Airbnbs, pop-ups & cafes",
    popular: false,
    features: [
      "Single-purpose interactive QR menu or digital guidebook",
      "Clean official bio-link hub for social profiles",
      "Direct tap-to-call, Maps & Messenger/Viber buttons",
      "Free .vercel.app link included (₱0/mo mandatory fee)",
    ],
  },
  {
    id: "starter-site",
    badge: "Starter Site",
    name: "Starter Site",
    priceRange: "₱1,999 – ₱3,499",
    billing: "one-time",
    delivery: "3–4 days",
    target: "Boutique cafes & independent local spots",
    popular: false,
    features: [
      "1-page editorial mobile site tailored to your brand",
      "Interactive menu or room guidebook with clean typography",
      "Google Maps pin & direct Messenger/Viber CTAs",
      "Free .vercel.app link included (₱0/mo mandatory fee)",
    ],
  },
  {
    id: "direct-system",
    badge: "Most Popular",
    name: "Direct Booking / Order System",
    priceRange: "₱4,999 – ₱8,500",
    billing: "one-time",
    delivery: "5–7 days",
    target: "Private resorts, villas, cafes & pickup kitchens",
    popular: true,
    features: [
      "Live Day/Night/Overnight calendar OR direct order builder",
      "Official Verified Presence module & quote calculator",
      "Phone-friendly owner dashboard with PIN access",
      "Messenger/Viber slip dispatch & free .vercel.app link",
    ],
  },
  {
    id: "flagship",
    badge: "Full Flagship",
    name: "Full Digital Flagship",
    priceRange: "₱10,500 – ₱16,500",
    billing: "one-time",
    delivery: "7–10 days",
    target: "Full-scale resorts, multi-branch cafes & venues",
    popular: false,
    features: [
      "Multi-page editorial site & full booking/order engine",
      "Guest guidebook + event estimator OR loyalty stamp card",
      "Basic local SEO & search-ready social previews",
      "1-year .com domain registration & setup included",
    ],
  },
];

export const FOUNDING_PARTNER_SLOTS = [
  {
    slot: "01 / 03 Available",
    focus: "Private Resort · Lipa / Tagaytay",
    perk: "Priority turnaround + featured case study slot",
  },
  {
    slot: "02 / 03 Available",
    focus: "Staycation / Villa",
    perk: "Priority turnaround + featured case study slot",
  },
  {
    slot: "03 / 03 Available",
    focus: "Cafe / Hospitality Venue",
    perk: "Priority turnaround + featured case study slot",
  },
];

export const STUDIO_FAQS = [
  {
    q: "Are there mandatory monthly fees?",
    a: "No. Every package is a transparent one-time build with a free .vercel.app link and self-serve owner controls at ₱0/mo mandatory cost. Optional Starter Care (₱399/mo) and Growth Care (₱799/mo) plans are strictly opt-in with zero lock-in.",
  },
  {
    q: "Can I update rates, dates, or sold-out items from my phone?",
    a: "Yes. Booking and ordering systems include a clean, PIN-protected owner dashboard designed for smartphones so you can block dates, adjust rates, or mark items sold out in seconds.",
  },
  {
    q: "Do I need a .com or .ph domain right away?",
    a: "Not at all. Every package launches with a fast, free .vercel.app link. When you are ready for a custom domain, .com registration (Year 1) is included in Full Digital Flagship, while .com on lower tiers and all .ph domains are billed strictly at cost.",
  },
  {
    q: "How does this protect my guests from fake Facebook pages?",
    a: "Your official website gives guests one authentic, verified destination linked from your Google Maps and social bios — showing locked official booking contact details, reference slips, and clear verification notices before they ever send a reservation.",
  },
  {
    q: "Do my guests need to create an account or download an app?",
    a: "Never. Everything works instantly inside any mobile browser and hands off a clean, itemized booking or order summary straight to your Messenger or Viber in one tap.",
  },
  {
    q: "What happens after I submit a preview request?",
    a: "We review your Facebook, Instagram, or listing link and prepare a tailored mobile preview using your real photos and packages within 24–48 hours — before you commit to the full build.",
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
