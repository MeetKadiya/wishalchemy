import { NextResponse } from "next/server";
import { db } from "@/server/db";
import { requireSessionUser } from "@/server/auth";
import { saveDraftSchema } from "@/lib/validation";
import { getTemplateBySlug } from "@/templates/catalog";
import { isDatabaseConfigured } from "@/config/env";

export async function POST(req: Request) {
  const user = await requireSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  try {
    const body = await req.json();
    const parsed = saveDraftSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid draft." }, { status: 400 });
    }

    const catalogTpl = getTemplateBySlug(parsed.data.templateSlug);
    if (!catalogTpl) {
      return NextResponse.json({ error: "Template not found." }, { status: 404 });
    }

    const dbTpl = await db.template.findUnique({ where: { slug: catalogTpl.slug } });
    if (!dbTpl) {
      return NextResponse.json({ error: "Template record is missing in database. Run seed." }, { status: 404 });
    }

    if (parsed.data.personalization.photos.length > catalogTpl.maxPhotos) {
      return NextResponse.json(
        { error: `This template allows up to ${catalogTpl.maxPhotos} photographs.` },
        { status: 400 }
      );
    }

    if (parsed.data.wishId) {
      const existing = await db.wish.findUnique({ where: { id: parsed.data.wishId } });
      if (!existing || existing.userId !== user.id) {
        return NextResponse.json({ error: "Wish not found or unauthorized." }, { status: 403 });
      }
      await db.wish.update({
        where: { id: existing.id },
        data: {
          title: parsed.data.title,
          draft: {
            upsert: {
              create: { personalization: parsed.data.personalization as object },
              update: { personalization: parsed.data.personalization as object },
            },
          },
        },
      });
      return NextResponse.json({ wishId: existing.id });
    }

    const created = await db.wish.create({
      data: {
        userId: user.id,
        templateId: dbTpl.id,
        templateVersion: catalogTpl.version,
        title: parsed.data.title,
        status: "DRAFT",
        draft: {
          create: {
            personalization: parsed.data.personalization as object,
          },
        },
      },
      select: { id: true },
    });

    return NextResponse.json({ wishId: created.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save draft." }, { status: 500 });
  }
}
