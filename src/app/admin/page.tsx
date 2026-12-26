import { Suspense } from "react";
import { redirect } from "next/navigation";
import { db } from "@/server/db";
import { requireSessionUser } from "@/server/auth";
import { isDatabaseConfigured } from "@/config/env";
import { TEMPLATE_CATALOG } from "@/templates/catalog";
import { formatMoney } from "@/lib/pricing";

async function AdminContent() {
  if (!isDatabaseConfigured()) {
    return (
      <div className="rounded-3xl border border-[#392653]/12 bg-white p-8">
        <h2 className="font-serif text-2xl font-bold text-[#252035]">Admin Console (Database Offline)</h2>
        <p className="mt-2 text-sm text-[#252035]/70">
          Connect PostgreSQL and sign in with an <code className="rounded bg-[#392653]/10 px-1.5 py-0.5">ADMIN</code> account to inspect real revenue, orders, coupons, moderation queues, and hosting policy settings.
        </p>
        <p className="mt-4 text-xs text-[#252035]/60">
          Loaded catalog templates: <strong>{TEMPLATE_CATALOG.length}</strong> unique 3D definitions.
        </p>
      </div>
    );
  }

  const user = await requireSessionUser();
  if (!user || user.role !== "ADMIN") {
    redirect("/login");
  }

  const [customerCount, paidOrders, publishedCount, failedPayments, coupons] =
    await Promise.all([
      db.user.count(),
      db.order.findMany({ where: { status: "PAID" }, select: { totalMinor: true, currency: true } }),
      db.publishedWish.count({ where: { unpublishedAt: null } }),
      db.payment.count({ where: { status: "FAILED" } }),
      db.coupon.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
    ]);

  const inrTotal = paidOrders.filter((o) => o.currency === "INR").reduce((sum, o) => sum + o.totalMinor, 0);
  const usdTotal = paidOrders.filter((o) => o.currency === "USD").reduce((sum, o) => sum + o.totalMinor, 0);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#392653]/12 bg-white p-5">
          <p className="text-xs text-[#252035]/60">INR Revenue</p>
          <p className="mt-1 text-2xl font-bold text-[#392653]">{formatMoney(inrTotal, "INR")}</p>
        </div>
        <div className="rounded-2xl border border-[#392653]/12 bg-white p-5">
          <p className="text-xs text-[#252035]/60">USD Revenue</p>
          <p className="mt-1 text-2xl font-bold text-[#392653]">{formatMoney(usdTotal, "USD")}</p>
        </div>
        <div className="rounded-2xl border border-[#392653]/12 bg-white p-5">
          <p className="text-xs text-[#252035]/60">Customers</p>
          <p className="mt-1 text-2xl font-bold text-[#392653]">{customerCount}</p>
        </div>
        <div className="rounded-2xl border border-[#392653]/12 bg-white p-5">
          <p className="text-xs text-[#252035]/60">Published / Failed Payments</p>
          <p className="mt-1 text-2xl font-bold text-[#392653]">
            {publishedCount} <span className="text-sm font-normal text-rose-600">/ {failedPayments}</span>
          </p>
        </div>
      </div>

      <section className="rounded-3xl border border-[#392653]/12 bg-white p-6">
        <h2 className="font-serif text-xl font-bold text-[#252035]">Active Coupons</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {coupons.map((c) => (
            <div key={c.id} className="rounded-2xl border border-[#392653]/10 bg-[#FFF9F5] p-4 text-xs">
              <p className="font-bold text-[#392653]">{c.code}</p>
              <p className="mt-1 text-[#252035]/70">
                {c.discountType === "PERCENT" ? `${c.discountValue}% off` : `${c.discountValue} minor units off`}
              </p>
              <p className="mt-1">{c.active ? "Active" : "Inactive"}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#392653]/60">
        Administration
      </p>
      <h1 className="mt-1 font-serif text-3xl font-bold text-[#252035]">
        WishAlchemy Admin Console
      </h1>
      <div className="mt-8">
        <Suspense fallback={<div className="py-12 text-center text-sm">Loading analytics...</div>}>
          <AdminContent />
        </Suspense>
      </div>
    </div>
  );
}
