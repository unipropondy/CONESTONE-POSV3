function resolveRootKioskUrl(): string {
  const appEnv = String(process.env.EXPO_PUBLIC_APP_ENV || "production").trim().toLowerCase();
  const url = String(
    process.env.EXPO_PUBLIC_KIOSK_API_URL ||
    process.env.EXPO_PUBLIC_API_URL ||
    (appEnv === "staging" ? "" : "https://conestonepos-qr082026-production.up.railway.app")
  ).trim();
  if (!url) {
    throw new Error("FATAL [StagingGuard]: EXPO_PUBLIC_KIOSK_API_URL or EXPO_PUBLIC_API_URL is required in staging.");
  }
  return url.replace(/\/+$/, "");
}

export const BASE_URL = resolveRootKioskUrl();
export const API_URL = BASE_URL;
export const API = `${BASE_URL}/api`;
export const API_BASE = API;

export default API;
