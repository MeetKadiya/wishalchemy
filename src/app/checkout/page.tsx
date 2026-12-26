"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, SUPPORTED_BILLING_COUNTRIES } from "@/config/site";
import { formatMoney } from "@/lib/pricing";

function CheckoutContent() {
  const params = useSearchParams();
  const wishId = params.get("wishId") ?? "";
  const [billingCountry, setBillingCountry] = useState("IN");
  const [couponCode, setCouponCode] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [quote, setQuote] = useState<{
    orderNumber: string;
    totalAmountMinor: number;
    currency: "INR" | "USD";
    mode: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    if (!wishId) {
      setStatus("Missing wish ID. Start by personalizing a template in the editor.");
      return;
    }
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wishId,
          billingCountry,
          couponCode: couponCode.trim() || undefined,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        orderNumber?: string;
        quote?: { totalAmountMinor: number; currency: "INR" | "USD" };
        provider?: { mode: string; checkoutUrl?: string };
      };
      if (!res.ok) {
        setStatus(data.error ?? "Unable to create checkout order.");
        setLoading(false);
        return;
      }
      if (data.provider?.checkoutUrl) {
        window.location.href = data.provider.checkoutUrl;
        return;
      }
      setQuote({
        orderNumber: data.orderNumber ?? "",
        totalAmountMinor: data.quote?.totalAmountMinor ?? 0,
        currency: data.quote?.currency ?? "INR",
        mode: data.provider?.mode ?? "unconfigured",
      });
      setStatus(
        data.provider?.mode === "unconfigured"
          ? "Order created in database! Connect live/sandbox Razorpay or Stripe credentials in .env to complete payment capture."
          : "Order initialized. Complete verification through the payment provider."
      );
    } catch {
      setStatus("Checkout request failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-[#392653]/12 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-2 text-[#392653]">
          <ShieldCheck className="h-5 w-5 text-[#E7BC72]" />
          <h1 className="font-serif text-2xl font-bold">Secure Regional Checkout</h1>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[#252035]/70">
          {SITE_CONFIG.hostingPolicy.disclosure} Prices are computed exclusively server-side in integer minor currency units.
        </p>

        <form onSubmit={handleCheckout} className="mt-6 space-y-5">
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#392653]">Billing Country</span>
            <select
              value={billingCountry}
              onChange={(e) => setBillingCountry(e.target.value)}
              className="w-full rounded-xl border border-[#392653]/18 bg-[#FFF9F5] px-3.5 py-2.5 text-sm"
            >
              {SUPPORTED_BILLING_COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name} ({c.currency} via {c.region === "IN" ? "Razorpay" : "Stripe"})
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#392653]">Coupon Code (optional)</span>
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
              placeholder="WELCOME10"
              className="w-full rounded-xl border border-[#392653]/18 bg-[#FFF9F5] px-3.5 py-2.5 text-sm"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#392653] py-3.5 text-sm font-semibold text-white hover:bg-[#4e3472] disabled:opacity-60"
          >
            <Lock className="h-4 w-4 text-[#E7BC72]" />
            {loading ? "Preparing secure order..." : "Continue to Payment"}
          </button>
        </form>

        {quote && (
          <div className="mt-6 rounded-2xl border border-[#392653]/12 bg-[#FFF9F5] p-4 text-sm">
            <p><strong>Order:</strong> {quote.orderNumber}</p>
            <p><strong>Server-verified Total:</strong> {formatMoney(quote.totalAmountMinor, quote.currency)}</p>
          </div>
        )}

        {status && (
          <p className="mt-4 rounded-xl bg-[#B8A4F4]/15 px-4 py-3 text-xs text-[#392653]">
            {status}
          </p>
        )}

        <div className="mt-6 text-center">
          <Link href="/dashboard" className="text-xs font-semibold text-[#392653] underline">
            Return to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center text-sm">Loading checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
