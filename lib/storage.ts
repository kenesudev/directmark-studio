import {
  INITIAL_CAFE_ITEMS,
  INITIAL_LOYALTY_PROFILES,
  buildInitialCourtState,
  buildInitialResortState,
} from "./mockData";
import { isSupabaseConfigured, supabaseSelect, supabaseUpsert } from "./supabaseClient";
import { CafeItem, CourtState, LoyaltyProfile, ResortState } from "./types";

const CAFE_KEY = "directmark_cafe_items_v3";
const RESORT_KEY = "directmark_resort_state_v2";
const COURT_KEY = "directmark_court_state_v1";
const LOYALTY_KEY = "directmark_cafe_loyalty_v1";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function getDataSourceLabel(): "Live Cloud Sync" | "Interactive Demo Mode" {
  return isSupabaseConfigured() ? "Live Cloud Sync" : "Interactive Demo Mode";
}

/* ==================== CAFE ITEMS ==================== */

export function loadCafeItemsSync(): CafeItem[] {
  if (!isBrowser()) return INITIAL_CAFE_ITEMS;
  try {
    const raw = window.localStorage.getItem(CAFE_KEY);
    if (!raw) {
      window.localStorage.setItem(CAFE_KEY, JSON.stringify(INITIAL_CAFE_ITEMS));
      return INITIAL_CAFE_ITEMS;
    }
    const parsed = JSON.parse(raw) as CafeItem[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_CAFE_ITEMS;
  } catch {
    return INITIAL_CAFE_ITEMS;
  }
}

export async function loadCafeItems(): Promise<CafeItem[]> {
  if (isSupabaseConfigured()) {
    const remote = await supabaseSelect<CafeItem>("cafe_items", "select=*");
    if (remote && remote.length > 0) return remote;
  }
  return loadCafeItemsSync();
}

export function saveCafeItems(items: CafeItem[]): void {
  if (isBrowser()) {
    try {
      window.localStorage.setItem(CAFE_KEY, JSON.stringify(items));
    } catch {
      // ignore quota errors
    }
  }
  if (isSupabaseConfigured()) {
    void supabaseUpsert("cafe_items", items);
  }
}

export function resetCafeItems(): CafeItem[] {
  if (isBrowser()) {
    try {
      window.localStorage.setItem(CAFE_KEY, JSON.stringify(INITIAL_CAFE_ITEMS));
    } catch {
      // ignore
    }
  }
  return INITIAL_CAFE_ITEMS;
}

/* ==================== LOYALTY PROFILES ==================== */

export function loadLoyaltyProfiles(): LoyaltyProfile[] {
  if (!isBrowser()) return INITIAL_LOYALTY_PROFILES;
  try {
    const raw = window.localStorage.getItem(LOYALTY_KEY);
    if (!raw) {
      window.localStorage.setItem(LOYALTY_KEY, JSON.stringify(INITIAL_LOYALTY_PROFILES));
      return INITIAL_LOYALTY_PROFILES;
    }
    const parsed = JSON.parse(raw) as LoyaltyProfile[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_LOYALTY_PROFILES;
  } catch {
    return INITIAL_LOYALTY_PROFILES;
  }
}

export function saveLoyaltyProfiles(profiles: LoyaltyProfile[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(LOYALTY_KEY, JSON.stringify(profiles));
  } catch {
    // ignore
  }
}

/* ==================== RESORT STATE ==================== */

export function loadResortStateSync(): ResortState {
  const fallback = buildInitialResortState();
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(RESORT_KEY);
    if (!raw) {
      window.localStorage.setItem(RESORT_KEY, JSON.stringify(fallback));
      return fallback;
    }
    const parsed = JSON.parse(raw) as Partial<ResortState>;
    if (!parsed || !parsed.rates || !parsed.bookings) return fallback;
    return {
      rates: parsed.rates,
      bookings: parsed.bookings,
      pendingBookings: parsed.pendingBookings ?? fallback.pendingBookings,
      verifiedPaymentAccount:
        parsed.verifiedPaymentAccount ?? fallback.verifiedPaymentAccount,
    };
  } catch {
    return fallback;
  }
}

export async function loadResortState(): Promise<ResortState> {
  return loadResortStateSync();
}

export function saveResortState(state: ResortState): void {
  if (isBrowser()) {
    try {
      window.localStorage.setItem(RESORT_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }
  if (isSupabaseConfigured()) {
    void supabaseUpsert("resort_state", [{ id: "casa-verde", ...state }]);
  }
}

export function resetResortState(): ResortState {
  const fresh = buildInitialResortState();
  if (isBrowser()) {
    try {
      window.localStorage.setItem(RESORT_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
  }
  return fresh;
}

/* ==================== COURT STATE ==================== */

export function loadCourtStateSync(): CourtState {
  const fallback = buildInitialCourtState();
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(COURT_KEY);
    if (!raw) {
      window.localStorage.setItem(COURT_KEY, JSON.stringify(fallback));
      return fallback;
    }
    const parsed = JSON.parse(raw) as Partial<CourtState>;
    if (!parsed || !parsed.slotStatuses || !parsed.openPlay || !parsed.equipment) {
      return fallback;
    }
    return {
      dayRate: parsed.dayRate ?? fallback.dayRate,
      primeRate: parsed.primeRate ?? fallback.primeRate,
      slotStatuses: parsed.slotStatuses,
      openPlay: parsed.openPlay,
      equipment: parsed.equipment,
    };
  } catch {
    return fallback;
  }
}

export function saveCourtState(state: CourtState): void {
  if (isBrowser()) {
    try {
      window.localStorage.setItem(COURT_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }
  if (isSupabaseConfigured()) {
    void supabaseUpsert("court_state", [{ id: "lipa-rally", ...state }]);
  }
}

export function resetCourtState(): CourtState {
  const fresh = buildInitialCourtState();
  if (isBrowser()) {
    try {
      window.localStorage.setItem(COURT_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
  }
  return fresh;
}
