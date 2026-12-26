import { NextResponse } from "next/server";
import { db } from "@/server/db";
import { requireSessionUser } from "@/server/auth";
import { isDatabaseConfigured } from "@/config/env";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await requireSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });

  const { id } = await params;
  const wish = await db.wish.findUnique({ where: { id } });
  if (!wish || wish.userId !== user.id) {
    return NextResponse.json({ error: "Wish not found or unauthorized." }, { status: 403 });
  }

  const body = (await req.json()) as { action?: "unpublish" };
  if (body.action === "unpublish") {
    await db.wish.update({ where: { id }, data: { status: "UNPUBLISHED" } });
    await db.publishedWish.updateMany({
      where: { wishId: id },
      data: { unpublishedAt: new Date() },
    });
    return NextResponse.json({ status: "UNPUBLISHED" });
  }
  return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await requireSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });

  const { id } = await params;
  const wish = await db.wish.findUnique({ where: { id } });
  if (!wish || wish.userId !== user.id) {
    return NextResponse.json({ error: "Wish not found or unauthorized." }, { status: 403 });
  }

  await db.wish.delete({ where: { id } });
  return NextResponse.json({ deleted: true });
}
