export interface GeoPoint {
  lat: number;
  lng: number;
  label?: string;
}

const EARTH_RADIUS_KM = 6371;
const PH_ROAD_FACTOR = 1.35;

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Great-circle Haversine distance in kilometers, scaled by 1.35x road factor
 * to approximate real Philippine provincial/highway driving distance.
 */
export function calculateRoadDistanceKm(origin: GeoPoint, dest: GeoPoint): number {
  const dLat = toRadians(dest.lat - origin.lat);
  const dLng = toRadians(dest.lng - origin.lng);
  const lat1 = toRadians(origin.lat);
  const lat2 = toRadians(dest.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const straightKm = EARTH_RADIUS_KM * c;

  if (straightKm < 0.8) return 1;
  return Math.max(1, Math.round(straightKm * PH_ROAD_FACTOR));
}

/**
 * Estimates drive time in minutes across regional velocity bands:
 * - Short local trips (≤15 km): ~28 km/h avg (tricycles, town traffic)
 * - Provincial roads (16–45 km): ~38 km/h avg
 * - Mixed highway / expressway (>45 km): ~50 km/h avg (SLEX/STAR + local exits)
 */
export function estimateDriveTimeMinutes(roadKm: number): number {
  if (roadKm <= 15) return Math.max(5, Math.round((roadKm / 28) * 60));
  if (roadKm <= 45) return Math.round((roadKm / 38) * 60);
  return Math.round((roadKm / 50) * 60);
}

export function formatDriveDuration(minutes: number): string {
  if (minutes < 60) return `~${minutes} min${minutes === 1 ? "" : "s"}`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) return `~${hrs} hr${hrs === 1 ? "" : "s"}`;
  return `~${hrs} hr${hrs === 1 ? "" : "s"} ${mins} mins`;
}

export function formatDistanceSummary(
  origin: GeoPoint,
  dest: GeoPoint,
  originLabel?: string
): {
  roadKm: number;
  driveMinutes: number;
  text: string;
} {
  const roadKm = calculateRoadDistanceKm(origin, dest);
  const driveMinutes = estimateDriveTimeMinutes(roadKm);
  const fromSuffix = originLabel ? `from ${originLabel}` : "from your location";
  return {
    roadKm,
    driveMinutes,
    text: `~${roadKm} km · ${formatDriveDuration(driveMinutes)} ${fromSuffix}`,
  };
}

/**
 * Opt-in browser Geolocation helper. Resolves with coordinates or throws a
 * clean user-facing error message so callers can fall back to PH City selector.
 */
export function requestUserLocation(timeoutMs = 8000): Promise<GeoPoint> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      reject(new Error("Location access is unavailable on this browser. Choose your city instead."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          label: "your location",
        });
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          reject(new Error("Location permission declined. Select your city below for estimates."));
        } else if (err.code === err.TIMEOUT) {
          reject(new Error("Location request timed out. Select your city below instead."));
        } else {
          reject(new Error("Could not detect GPS location. Select your city below."));
        }
      },
      { enableHighAccuracy: false, timeout: timeoutMs, maximumAge: 300000 }
    );
  });
}

export function buildGoogleMapsDirectionsUrl(dest: GeoPoint, origin?: GeoPoint): string {
  const params = new URLSearchParams({
    api: "1",
    destination: `${dest.lat},${dest.lng}`,
    travelmode: "driving",
  });
  if (origin) {
    params.set("origin", `${origin.lat},${origin.lng}`);
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export function buildWazeNavigateUrl(dest: GeoPoint): string {
  return `https://waze.com/ul?ll=${dest.lat},${dest.lng}&navigate=yes`;
}
