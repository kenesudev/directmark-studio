export interface PhCityOrigin {
  id: string;
  name: string;
  province: string;
  lat: number;
  lng: number;
}

/**
 * Bundled static PH origin cities/municipalities (₱0 stack, zero external API calls).
 * Shared by /verified and Sprint 2.2B's /preview/donkito-resort.
 */
export const PH_CITIES: PhCityOrigin[] = [
  { id: "lipa-city", name: "Lipa City", province: "Batangas", lat: 13.9411, lng: 121.1631 },
  { id: "batangas-city", name: "Batangas City", province: "Batangas", lat: 13.7565, lng: 121.0583 },
  { id: "sto-tomas", name: "Sto. Tomas", province: "Batangas", lat: 14.1079, lng: 121.1414 },
  { id: "malvar", name: "Malvar", province: "Batangas", lat: 14.0445, lng: 121.1583 },
  { id: "tanauan", name: "Tanauan City", province: "Batangas", lat: 14.0836, lng: 121.1476 },
  { id: "tagaytay", name: "Tagaytay City", province: "Cavite", lat: 14.1153, lng: 120.9621 },
  { id: "calamba", name: "Calamba City", province: "Laguna", lat: 14.2117, lng: 121.1653 },
  { id: "sta-rosa", name: "Sta. Rosa", province: "Laguna", lat: 14.3122, lng: 121.1114 },
  { id: "alabang", name: "Alabang (Muntinlupa)", province: "Metro Manila", lat: 14.4167, lng: 121.0419 },
  { id: "makati", name: "Makati City", province: "Metro Manila", lat: 14.5547, lng: 121.0244 },
  { id: "bgc", name: "BGC (Taguig)", province: "Metro Manila", lat: 14.5495, lng: 121.0499 },
  { id: "quezon-city", name: "Quezon City", province: "Metro Manila", lat: 14.676, lng: 121.0437 },
  { id: "manila", name: "Manila", province: "Metro Manila", lat: 14.5995, lng: 120.9842 },
  { id: "dasmarinas", name: "Dasmariñas", province: "Cavite", lat: 14.3294, lng: 120.9367 },
  { id: "lucena", name: "Lucena City", province: "Quezon", lat: 13.9414, lng: 121.6234 },
  { id: "san-juan-laiya", name: "San Juan / Laiya", province: "Batangas", lat: 13.6819, lng: 121.3974 },
  { id: "nasugbu", name: "Nasugbu", province: "Batangas", lat: 14.0725, lng: 120.6335 },
];

export const DEFAULT_ORIGIN_CITY_ID = "lipa-city";

export function getPhCityById(id: string): PhCityOrigin {
  return PH_CITIES.find((c) => c.id === id) ?? PH_CITIES[0];
}
