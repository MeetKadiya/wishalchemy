export const RESERVED_SUBDOMAINS = new Set([
  "www",
  "admin",
  "api",
  "dashboard",
  "payments",
  "checkout",
  "support",
  "mail",
  "auth",
  "login",
  "register",
  "assets",
  "static",
  "cdn",
  "app",
  "preview",
  "billing",
  "security",
  "help",
  "status",
  "docs",
  "blog",
  "shop",
  "store",
  "templates",
  "editor",
]);

const ABUSIVE_FRAGMENTS = ["phish", "scam", "malware", "banklogin", "paypal-verify"];

export interface SubdomainValidationResult {
  normalized: string;
  valid: boolean;
  reason?: string;
}

export function normalizeSubdomain(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
}

export function validateSubdomain(raw: string): SubdomainValidationResult {
  const normalized = normalizeSubdomain(raw);
  if (!normalized) {
    return { normalized, valid: false, reason: "Enter a website address." };
  }
  if (normalized.length < 3) {
    return { normalized, valid: false, reason: "Must be at least 3 characters long." };
  }
  if (normalized.length > 63) {
    return { normalized, valid: false, reason: "Must be 63 characters or fewer." };
  }
  if (!/^[a-z0-9-]+$/.test(normalized)) {
    return {
      normalized,
      valid: false,
      reason: "Use only lowercase letters, numbers, and hyphens.",
    };
  }
  if (normalized.startsWith("-") || normalized.endsWith("-")) {
    return {
      normalized,
      valid: false,
      reason: "Cannot start or end with a hyphen.",
    };
  }
  if (normalized.includes("--")) {
    return {
      normalized,
      valid: false,
      reason: "Cannot contain consecutive hyphens.",
    };
  }
  if (RESERVED_SUBDOMAINS.has(normalized)) {
    return {
      normalized,
      valid: false,
      reason: "This address is reserved by WishAlchemy.",
    };
  }
  if (ABUSIVE_FRAGMENTS.some((bad) => normalized.includes(bad))) {
    return {
      normalized,
      valid: false,
      reason: "This address is not permitted.",
    };
  }
  return { normalized, valid: true };
}

export function suggestSubdomainAlternatives(base: string): string[] {
  const clean = normalizeSubdomain(base).replace(/[^a-z0-9-]/g, "").slice(0, 48) || "special-wish";
  const trimmed = clean.replace(/^-+|-+$/g, "") || "special-wish";
  return [
    `${trimmed}-2026`,
    `${trimmed}-day`,
    `for-${trimmed}`,
    `${trimmed}-magic`,
  ].filter((s) => validateSubdomain(s).valid);
}

export function getHostingMode(): "subdomain" | "path" {
  return process.env.CUSTOMER_HOSTING_MODE === "subdomain" ? "subdomain" : "path";
}

export function getParentDomain(): string {
  return (process.env.PUBLIC_SITE_DOMAIN ?? "wishalchemy.com").toLowerCase().trim();
}

export function buildPublicWebsiteUrl(subdomain: string): string {
  const clean = normalizeSubdomain(subdomain);
  const mode = getHostingMode();
  const domain = getParentDomain();
  if (mode === "subdomain") {
    return `https://${clean}.${domain}`;
  }
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? "https://wishalchemy.pages.dev").replace(/\/$/, "");
  return `${appUrl}/w/${clean}`;
}
