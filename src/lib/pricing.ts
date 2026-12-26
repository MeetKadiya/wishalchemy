import {
  type CurrencyCode,
  type PricingTier,
  type RegionCode,
  SUPPORTED_BILLING_COUNTRIES,
  UNIVERSAL_PRICING,
} from "@/config/site";

export interface PriceQuote {
  region: RegionCode;
  countryCode: string;
  currency: CurrencyCode;
  baseAmountMinor: number;
  discountAmountMinor: number;
  taxAmountMinor: number;
  totalAmountMinor: number;
  couponCode?: string;
}

export interface CouponInput {
  code: string;
  discountType: "PERCENT" | "FIXED_MINOR";
  discountValue: number;
  currency?: CurrencyCode | null;
  active: boolean;
  expiresAt?: Date | null;
  maxRedemptions?: number | null;
  redemptionsCount?: number;
  minOrderMinor?: number | null;
}

export function resolveRegionFromCountry(countryCode?: string | null): {
  region: RegionCode;
  countryCode: string;
  currency: CurrencyCode;
  supported: boolean;
} {
  const normalized = (countryCode ?? "").trim().toUpperCase();
  if (!normalized) {
    return { region: "INTL", countryCode: "US", currency: "USD", supported: true };
  }
  const match = SUPPORTED_BILLING_COUNTRIES.find((c) => c.code === normalized);
  if (match) {
    return {
      region: match.region,
      countryCode: match.code,
      currency: match.currency,
      supported: true,
    };
  }
  if (normalized === "IN") {
    return { region: "IN", countryCode: "IN", currency: "INR", supported: true };
  }
  return { region: "INTL", countryCode: normalized, currency: "USD", supported: false };
}

export function getRegionalPrice(
  _tier: PricingTier,
  region: RegionCode,
  overrideMinor?: number
): { amountMinor: number; currency: CurrencyCode } {
  const base = UNIVERSAL_PRICING[region];
  if (typeof overrideMinor === "number" && Number.isInteger(overrideMinor) && overrideMinor > 0) {
    return { amountMinor: overrideMinor, currency: base.currency };
  }
  return { amountMinor: base.amountMinor, currency: base.currency };
}

export function calculateCouponDiscount(
  baseAmountMinor: number,
  currency: CurrencyCode,
  coupon?: CouponInput | null,
  now: Date = new Date()
): { valid: boolean; discountMinor: number; reason?: string } {
  if (!coupon) return { valid: true, discountMinor: 0 };
  if (!coupon.active) return { valid: false, discountMinor: 0, reason: "Coupon is inactive." };
  if (coupon.expiresAt && coupon.expiresAt.getTime() < now.getTime()) {
    return { valid: false, discountMinor: 0, reason: "Coupon has expired." };
  }
  if (
    typeof coupon.maxRedemptions === "number" &&
    (coupon.redemptionsCount ?? 0) >= coupon.maxRedemptions
  ) {
    return { valid: false, discountMinor: 0, reason: "Coupon redemption limit reached." };
  }
  if (coupon.currency && coupon.currency !== currency) {
    return { valid: false, discountMinor: 0, reason: `Coupon applies only to ${coupon.currency} orders.` };
  }
  if (typeof coupon.minOrderMinor === "number" && baseAmountMinor < coupon.minOrderMinor) {
    return { valid: false, discountMinor: 0, reason: "Order does not meet minimum coupon value." };
  }

  let discount = 0;
  if (coupon.discountType === "PERCENT") {
    const pct = Math.min(100, Math.max(0, coupon.discountValue));
    discount = Math.round((baseAmountMinor * pct) / 100);
  } else {
    discount = Math.max(0, Math.round(coupon.discountValue));
  }

  return { valid: true, discountMinor: Math.min(discount, baseAmountMinor) };
}

export function computeOrderQuote(params: {
  tier: PricingTier;
  countryCode?: string | null;
  overrideMinor?: number;
  taxRatePercent?: number;
  coupon?: CouponInput | null;
}): PriceQuote {
  const { region, countryCode } = resolveRegionFromCountry(params.countryCode);
  const { amountMinor, currency } = getRegionalPrice(params.tier, region, params.overrideMinor);
  const couponResult = calculateCouponDiscount(amountMinor, currency, params.coupon);
  const discountAmountMinor = couponResult.valid ? couponResult.discountMinor : 0;
  const taxable = Math.max(0, amountMinor - discountAmountMinor);
  const taxRate = Math.max(0, Math.min(50, params.taxRatePercent ?? 0));
  const taxAmountMinor = Math.round((taxable * taxRate) / 100);
  const totalAmountMinor = taxable + taxAmountMinor;

  return {
    region,
    countryCode,
    currency,
    baseAmountMinor: amountMinor,
    discountAmountMinor,
    taxAmountMinor,
    totalAmountMinor,
    couponCode: couponResult.valid && params.coupon ? params.coupon.code : undefined,
  };
}

export function formatMoney(amountMinor: number, currency: CurrencyCode): string {
  const major = amountMinor / 100;
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(major);
}
