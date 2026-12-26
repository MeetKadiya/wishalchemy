"use client";

import { useState } from "react";
import { Ticket } from "lucide-react";

const DEFAULT_COUPONS = [
  { title: "One Coffee / Ice Cream Date", note: "My treat, zero rushing, phones away." },
  { title: "One Movie Night Pick", note: "You choose the film AND the snacks." },
  { title: "One Surprise Outing", note: "Redeemable whenever you need a reset day." },
];

export function PersonalCouponBook({
  senderName,
  coupons = DEFAULT_COUPONS,
  className = "rounded-2xl border border-dashed border-current/35 bg-white/10 p-5 text-left",
}: {
  senderName: string;
  coupons?: Array<{ title: string; note: string }>;
  className?: string;
}) {
  const [redeemed, setRedeemed] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="flex items-center gap-2 text-lg font-bold">
          <Ticket className="h-5 w-5" /> Personal Promise Coupons
        </h3>
        <span className="text-[11px] opacity-65">
          Personal promises from {senderName} (not WishAlchemy monetary vouchers)
        </span>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {coupons.map((coupon, idx) => {
          const used = Boolean(redeemed[idx]);
          return (
            <button
              key={coupon.title}
              type="button"
              onClick={() => setRedeemed((prev) => ({ ...prev, [idx]: !prev[idx] }))}
              className={`transition hover:-translate-y-0.5 ${className}`}
            >
              <p className="text-sm font-bold">{coupon.title}</p>
              <p className="mt-1 text-xs opacity-75">{coupon.note}</p>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-widest opacity-80">
                {used ? "✓ Claimed!" : "Tap to claim promise"}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
