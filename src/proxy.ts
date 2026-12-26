import { NextResponse, type NextRequest } from "next/server";
import { getHostingMode, getParentDomain, validateSubdomain } from "@/lib/subdomain";

export function proxy(request: NextRequest) {
  if (getHostingMode() !== "subdomain") {
    return NextResponse.next();
  }

  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const parent = getParentDomain();

  if (!host || host === parent || host === `www.${parent}` || host === "localhost") {
    return NextResponse.next();
  }

  if (!host.endsWith(`.${parent}`)) {
    return NextResponse.next();
  }

  const subdomain = host.slice(0, -(parent.length + 1));
  if (!subdomain || subdomain.includes(".")) {
    return NextResponse.next();
  }

  if (!validateSubdomain(subdomain).valid) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  if (!url.pathname.startsWith("/w/") && !url.pathname.startsWith("/api/")) {
    url.pathname = `/w/${subdomain}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
