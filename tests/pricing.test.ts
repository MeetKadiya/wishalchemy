import { describe, expect, it } from "vitest";
import {
  calculateCouponDiscount,
  computeOrderQuote,
  formatMoney,
  resolveRegionFromCountry,
} from "@/lib/pricing";

describe("universal regional pricing engine", () => {
  it("resolves India to INR and international countries to USD", () => {
    expect(resolveRegionFromCountry("IN")).toMatchObject({ region: "IN", currency: "INR", supported: true });
    expect(resolveRegionFromCountry("US")).toMatchObject({ region: "INTL", currency: "USD", supported: true });
    expect(resolveRegionFromCountry("GB")).toMatchObject({ region: "INTL", currency: "USD", supported: true });
    expect(resolveRegionFromCountry("ZZ")).toMatchObject({ region: "INTL", currency: "USD", supported: false });
  });

  it("charges one universal price regardless of legacy tier label", () => {
    expect(computeOrderQuote({ tier: "STANDARD", countryCode: "IN" }).totalAmountMinor).toBe(4900);
    expect(computeOrderQuote({ tier: "PREMIUM", countryCode: "IN" }).totalAmountMinor).toBe(4900);
    expect(computeOrderQuote({ tier: "CINEMATIC", countryCode: "IN" }).totalAmountMinor).toBe(4900);
    expect(computeOrderQuote({ tier: "STANDARD", countryCode: "US" }).totalAmountMinor).toBe(499);
    expect(computeOrderQuote({ tier: "PREMIUM", countryCode: "US" }).totalAmountMinor).toBe(499);
    expect(computeOrderQuote({ tier: "CINEMATIC", countryCode: "US" }).totalAmountMinor).toBe(499);
  });

  it("applies percent and fixed coupons accurately without going negative", () => {
    const pct = calculateCouponDiscount(4900, "INR", {
      code: "SAVE10",
      discountType: "PERCENT",
      discountValue: 10,
      active: true,
    });
    expect(pct.valid).toBe(true);
    expect(pct.discountMinor).toBe(490);

    const capped = calculateCouponDiscount(499, "USD", {
      code: "HUGE",
      discountType: "FIXED_MINOR",
      discountValue: 10000,
      active: true,
    });
    expect(capped.discountMinor).toBe(499);
  });

  it("formats ₹49.00 and $4.99 cleanly", () => {
    expect(formatMoney(4900, "INR")).toContain("49.00");
    expect(formatMoney(499, "USD")).toBe("$4.99");
  });
});
