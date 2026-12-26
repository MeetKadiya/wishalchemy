import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const parsed = newsletterSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid email." },
        { status: 400 }
      );
    }
    return NextResponse.json({
      message: "Thanks for subscribing! We'll notify you when new seasonal 3D templates launch.",
    });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
