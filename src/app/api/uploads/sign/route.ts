import { NextResponse } from "next/server";
import { requireSessionUser } from "@/server/auth";
import { createSignedCloudinaryUpload } from "@/server/media";

export async function POST() {
  const user = await requireSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  const signed = createSignedCloudinaryUpload(`wishalchemy/${user.id}`);
  if (!signed) {
    return NextResponse.json(
      { error: "Cloudinary credentials are not configured. Set CLOUDINARY_* env variables." },
      { status: 503 }
    );
  }
  return NextResponse.json(signed);
}
