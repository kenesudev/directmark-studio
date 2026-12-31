import { DonkitoState, buildInitialDonkitoState } from "@/components/preview/donkito/donkitoData";

const DONKITO_STORAGE_KEY = "directmark_donkito_preview_v1";

function canUseBrowserStorage(): boolean {
  return typeof window !== "undefined";
}

export function loadDonkitoStateSync(): DonkitoState {
  const fallback = buildInitialDonkitoState();
  if (!canUseBrowserStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(DONKITO_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(DONKITO_STORAGE_KEY, JSON.stringify(fallback));
      return fallback;
    }
    const parsed = JSON.parse(raw) as DonkitoState;
    if (!parsed || !parsed.rates || !parsed.dateStatuses) return fallback;
    return parsed;
  } catch {
    return fallback;
  }
}

export function saveDonkitoState(state: DonkitoState): void {
  if (!canUseBrowserStorage()) return;
  try {
    window.localStorage.setItem(DONKITO_STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event("storage"));
  } catch {
    // ignore quota errors
  }
}

export function resetDonkitoState(): DonkitoState {
  const initial = buildInitialDonkitoState();
  saveDonkitoState(initial);
  return initial;
}
