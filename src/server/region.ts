import { headers } from "next/headers";
import { resolveRegionFromCountry } from "@/lib/pricing";

export async function detectServerRegion() {
  try {
    const hdrs = await headers();
    const country =
      hdrs.get("x-vercel-ip-country") ??
      hdrs.get("cf-ipcountry") ??
      hdrs.get("x-country-code") ??
      null;
    return resolveRegionFromCountry(country);
  } catch {
    return resolveRegionFromCountry(null);
  }
}
