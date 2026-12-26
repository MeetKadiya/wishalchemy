import { NextResponse } from "next/server";
import { db } from "@/server/db";
import { requireSessionUser } from "@/server/auth";
import { adminSettingsSchema } from "@/lib/validation";
import { isDatabaseConfigured } from "@/config/env";

export async function PATCH(req: Request) {
  const user = await requireSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const parsed = adminSettingsSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid settings." }, { status: 400 });
  }

  const settings = await db.platformSettings.upsert({
    where: { id: "default" },
    create: { id: "default", ...parsed.data },
    update: parsed.data,
  });

  await db.auditLog.create({
    data: {
      actorId: user.id,
      action: "PLATFORM_SETTINGS_UPDATED",
      entity: "PlatformSettings",
      entityId: "default",
      metadata: parsed.data,
    },
  });

  return NextResponse.json({ settings });
}
