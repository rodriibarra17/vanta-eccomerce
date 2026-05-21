import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const session = request.cookies.get("vanta-admin-session")?.value;

  if (request.nextUrl.pathname.startsWith("/vanta-core-system/dashboard") && session !== "true") {
    return NextResponse.redirect(new URL("/vanta-core-system", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/vanta-core-system/:path*"]
};
