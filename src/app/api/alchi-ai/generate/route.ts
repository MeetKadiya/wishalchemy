import { NextResponse } from "next/server";
import { alchiRequestSchema, generateAlchiSuggestion } from "@/lib/alchi-ai";
import { checkRateLimit } from "@/lib/security";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (!checkRateLimit(`alchi:${ip}`, 30, 60_000).allowed) {
    return NextResponse.json(
      { error: "Too many suggestions requested. Please pause a moment." },
      { status: 429 }
    );
  }

  try {
    const parsed = alchiRequestSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request." },
        { status: 400 }
      );
    }
    return NextResponse.json(generateAlchiSuggestion(parsed.data));
  } catch {
    return NextResponse.json({ error: "Unable to generate suggestion." }, { status: 400 });
  }
}
