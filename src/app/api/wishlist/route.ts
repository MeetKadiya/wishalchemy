import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/server/db";
import { requireSessionUser } from "@/server/auth";
import { isDatabaseConfigured } from "@/config/env";

const bodySchema = z.object({ templateSlug: z.string().min(1).max(100) });

export async function POST(req: Request) {
  const user = await requireSessionUser();
  if (!user) return NextResponse.json({ saved: false, guest: true }, { status: 200 });
  if (!isDatabaseConfigured()) return NextResponse.json({ saved: false }, { status: 503 });

  const parsed = bodySchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid template." }, { status: 400 });

  const tpl = await db.template.findUnique({ where: { slug: parsed.data.templateSlug } });
  if (!tpl) return NextResponse.json({ error: "Template not found." }, { status: 404 });

  const existing = await db.wishlist.findUnique({
    where: { userId_templateId: { userId: user.id, templateId: tpl.id } },
  });

  if (existing) {
    await db.wishlist.delete({ where: { id: existing.id } });
    return NextResponse.json({ wishlisted: false });
  }
  await db.wishlist.create({ data: { userId: user.id, templateId: tpl.id } });
  return NextResponse.json({ wishlisted: true });
}
