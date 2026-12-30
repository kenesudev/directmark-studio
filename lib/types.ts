export type CafeCategory =
  | "All Items"
  | "Iced Espresso"
  | "Hot Pour-Over"
  | "Non-Coffee & Matcha"
  | "Pastries & Trays";

export interface CafeItem {
  id: string;
  name: string;
  category: Exclude<CafeCategory, "All Items">;
  description: string;
  price: number;
  image: string;
  available: boolean;
  isDrink: boolean;
  featured?: boolean;
  tag?: string;
}

export interface CartItem {
  cartId: string;
  item: CafeItem;
  quantity: number;
  size?: "Regular" | "Upsize";
  milk?: "Dairy Standard" | "Oat Milk" | "Almond Milk";
  sweetness?: "0%" | "50%" | "100%";
  addOns: string[];
  note?: string;
  unitPrice: number;
}

export interface LoyaltyProfile {
  phone: string;
  customerName: string;
  stamps: number; // out of 8
  totalRedeemed: number;
}

export type ResortSlotType = "day_tour" | "night_swim" | "overnight" | "cottage";

export interface ResortSlotDefinition {
  id: ResortSlotType;
  label: string;
  shortLabel: string;
  hours: string;
  basePax: number;
  description: string;
}

export interface ResortRates {
  day_tour: number;
  night_swim: number;
  overnight: number;
  cottage: number;
  extraPaxRate: number;
}

export interface ResortAddOn {
  id: string;
  label: string;
  price: number;
  description: string;
}

/**
 * Date string key format: YYYY-MM-DD -> array of booked slot types
 */
export type ResortBookingsMap = Record<string, ResortSlotType[]>;

export interface ResortState {
  rates: ResortRates;
  bookings: ResortBookingsMap;
}
