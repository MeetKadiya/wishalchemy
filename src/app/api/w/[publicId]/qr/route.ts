import { NextResponse } from "next/server";
import QRCode from "qrcode";
import { SITE_CONFIG } from "@/config/site";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ publicId: string }> }
) {
  const { publicId } = await params;
  if (!/^[a-zA-Z0-9_-]{4,64}$/.test(publicId)) {
    return NextResponse.json({ error: "Invalid wish identifier." }, { status: 400 });
  }
  const url = `${SITE_CONFIG.url}/w/${encodeURIComponent(publicId)}`;
  const svg = await QRCode.toString(url, {
    type: "svg",
    margin: 2,
    width: 280,
    color: { dark: "#392653", light: "#FFF9F5" },
  });
  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
