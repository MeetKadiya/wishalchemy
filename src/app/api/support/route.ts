import { NextResponse } from "next/server";
import { db } from "@/server/db";
import { supportRequestSchema } from "@/lib/validation";
import { isDatabaseConfigured } from "@/config/env";
import { requireSessionUser } from "@/server/auth";

export async function POST(req: Request) {
  try {
    const parsed = supportRequestSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid support request." },
        { status: 400 }
      );
    }

    if (isDatabaseConfigured()) {
      const user = await requireSessionUser();
      await db.supportRequest.create({
        data: {
          userId: user?.id,
          name: parsed.data.name,
          email: parsed.data.email,
          subject: parsed.data.subject,
          message: parsed.data.message,
        },
      });
    }

    return NextResponse.json({
      message: "Support request received. Our team will follow up via email.",
    });
  } catch {
    return NextResponse.json({ error: "Unable to submit request." }, { status: 500 });
  }
}
