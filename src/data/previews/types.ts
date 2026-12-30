import { ResortSlotType } from "@/lib/types";

export interface PreviewPayoutAccount {
  bankLabel: string;
  accountName: string;
  accountMask: string;
}

export interface PreviewNearbySpot {
  name: string;
  category: string;
  distance: string;
  hours: string;
  phone: string;
}

export interface ResortPreviewConfig {
  slug: string;
  propertyName: string;
  tagline: string;
  location: string;
  distanceNote: string;
  verifiedDomain: string;
  messengerHandle: string;
  promoCode: string;
  wifiSsid: string;
  wifiPassword: string;
  heroImages: string[];
  amenities: string[];
  payoutAccounts: PreviewPayoutAccount[];
  rates: {
    day_tour: number;
    night_swim: number;
    overnight: number;
    cottage: number;
    extraPaxRate: number;
  };
  /** Day offsets from today (e.g. "1", "4") -> booked slot IDs */
  bookedOffsetDays: Record<string, ResortSlotType[]>;
  nearbySpots: PreviewNearbySpot[];
  preparedForNote: string;
}
