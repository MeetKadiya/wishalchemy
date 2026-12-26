import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { db } from "@/server/db";
import { requireSessionUser } from "@/server/auth";
import { isDatabaseConfigured } from "@/config/env";
import { formatMoney } from "@/lib/pricing";
import { formatDate } from "@/lib/utils";
import { ExternalLink, QrCode, Sparkles } from "lucide-react";

async function DashboardContent() {
  const user = await requireSessionUser();
  if (!user) {
    if (!isDatabaseConfigured()) {
      return (
        <div className="rounded-3xl border border-[#392653]/12 bg-white p-8">
          <h2 className="font-serif text-2xl font-bold text-[#252035]">Connect PostgreSQL to activate your dashboard</h2>
          <p className="mt-2 text-sm text-[#252035]/70">
            Configure <code className="rounded bg-[#392653]/10 px-1.5 py-0.5">DATABASE_URL</code>, run{" "}
            <code className="rounded bg-[#392653]/10 px-1.5 py-0.5">npx prisma db push &amp;&amp; npx tsx prisma/seed.ts</code>,
            then sign in to manage drafts, purchases, receipts, and published wishes.
          </p>
          <Link href="/templates" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#392653] px-5 py-2.5 text-sm font-semibold text-white">
            <Sparkles className="h-4 w-4 text-[#E7BC72]" /> Explore Templates
          </Link>
        </div>
      );
    }
    redirect("/login");
  }

  const [wishes, orders, notifications] = await Promise.all([
    db.wish.findMany({
      where: { userId: user.id },
      include: { template: true, publishedWish: true, entitlement: true },
      orderBy: { updatedAt: "desc" },
    }),
    db.order.findMany({
      where: { userId: user.id },
      include: { receipt: true, items: true },
      orderBy: { createdAt: "desc" },
    }),
    db.notification.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
  ]);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#392653]/12 bg-white p-5">
          <p className="text-xs text-[#252035]/60">Total Wishes</p>
          <p className="mt-1 text-2xl font-bold text-[#392653]">{wishes.length}</p>
        </div>
        <div className="rounded-2xl border border-[#392653]/12 bg-white p-5">
          <p className="text-xs text-[#252035]/60">Published Live</p>
          <p className="mt-1 text-2xl font-bold text-[#392653]">
            {wishes.filter((w) => w.status === "PUBLISHED").length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#392653]/12 bg-white p-5">
          <p className="text-xs text-[#252035]/60">Orders &amp; Receipts</p>
          <p className="mt-1 text-2xl font-bold text-[#392653]">{orders.length}</p>
        </div>
      </div>

      <section className="rounded-3xl border border-[#392653]/12 bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-[#252035]">My Wishes</h2>
          <Link href="/templates" className="rounded-full bg-[#392653] px-4 py-2 text-xs font-semibold text-white">
            + New Wish
          </Link>
        </div>

        {wishes.length === 0 ? (
          <p className="mt-4 text-sm text-[#252035]/65">No wishes created yet. Pick a template to start.</p>
        ) : (
          <div className="mt-4 divide-y divide-[#392653]/10">
            {wishes.map((w) => (
              <div key={w.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div>
                  <h3 className="font-semibold text-[#252035]">{w.title}</h3>
                  <p className="text-xs text-[#252035]/60">
                    {w.template.name} · Status: <strong>{w.status}</strong> · Updated {formatDate(w.updatedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/editor/${w.template.slug}`} className="rounded-full border border-[#392653]/20 px-3 py-1.5 text-xs font-medium text-[#392653]">
                    Edit
                  </Link>
                  {!w.entitlement && (
                    <Link href={`/checkout?wishId=${w.id}`} className="rounded-full bg-[#392653] px-3 py-1.5 text-xs font-semibold text-white">
                      Checkout
                    </Link>
                  )}
                  {w.publishedWish && (
                    <>
                      <Link href={`/w/${w.publishedWish.publicId}`} className="inline-flex items-center gap-1 rounded-full bg-[#B8A4F4]/25 px-3 py-1.5 text-xs font-semibold text-[#392653]">
                        Open <ExternalLink className="h-3 w-3" />
                      </Link>
                      <a href={`/api/w/${w.publishedWish.publicId}/qr`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-[#392653]/20 px-3 py-1.5 text-xs font-medium text-[#392653]">
                        <QrCode className="h-3 w-3" /> QR
                      </a>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-[#392653]/12 bg-white p-6">
        <h2 className="font-serif text-xl font-bold text-[#252035]">Purchase History &amp; Receipts</h2>
        {orders.length === 0 ? (
          <p className="mt-4 text-sm text-[#252035]/65">No orders yet.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#392653]/10 text-xs text-[#252035]/60">
                <tr>
                  <th className="py-2 pr-4">Order</th>
                  <th className="py-2 pr-4">Date</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2 pr-4">Total</th>
                  <th className="py-2">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#392653]/10 text-xs">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="py-3 pr-4 font-medium">{o.orderNumber}</td>
                    <td className="py-3 pr-4">{formatDate(o.createdAt)}</td>
                    <td className="py-3 pr-4">{o.status}</td>
                    <td className="py-3 pr-4 font-semibold">{formatMoney(o.totalMinor, o.currency)}</td>
                    <td className="py-3">{o.receipt?.receiptNumber ?? "Pending"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {notifications.length > 0 && (
        <section className="rounded-3xl border border-[#392653]/12 bg-white p-6">
          <h2 className="font-serif text-xl font-bold text-[#252035]">Notifications</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {notifications.map((n) => (
              <li key={n.id} className="rounded-xl bg-[#FFF9F5] p-3">
                <p className="font-semibold text-[#392653]">{n.title}</p>
                <p className="text-xs text-[#252035]/70">{n.body}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#392653]/60">
        Customer Dashboard
      </p>
      <h1 className="mt-1 font-serif text-3xl font-bold text-[#252035]">
        My Wishes &amp; Orders
      </h1>
      <div className="mt-8">
        <Suspense fallback={<div className="py-12 text-center text-sm">Loading dashboard...</div>}>
          <DashboardContent />
        </Suspense>
      </div>
    </div>
  );
}
