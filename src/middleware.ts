import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // NextAuth v5 uses __Secure-authjs.session-token in production (HTTPS)
  // and authjs.session-token in development (HTTP)
  const token = await getToken({
    req,
    secret: process.env.AUTH_SECRET,
    // Support both cookie names used by NextAuth v5
    cookieName: req.url.startsWith("https")
      ? "__Secure-authjs.session-token"
      : "authjs.session-token",
  });

  const isLoggedIn = !!token;
  const role = (token as any)?.role as string | undefined;

  const protectedPaths = ["/dashboard", "/tools", "/library", "/settings", "/history", "/admin", "/chat", "/upgrade", "/checkout"];
  const authPaths      = ["/login", "/signup"];

  const isProtected = protectedPaths.some(p => pathname.startsWith(p));
  const isAuthPath  = authPaths.some(p => pathname === p || pathname.startsWith(p + "/"));

  // 1. Not logged in → send to login
  if (isProtected && !isLoggedIn) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 2. Logged-in ADMIN trying to access non-admin protected routes → admin panel
  if (isLoggedIn && role === "ADMIN" && isProtected && !pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/admin/dashboard", req.url));
  }

  // 3. Already logged in → skip auth pages
  if (isAuthPath && isLoggedIn) {
    const destination = role === "ADMIN" ? "/admin/dashboard" : "/dashboard";
    return NextResponse.redirect(new URL(destination, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/tools/:path*",
    "/library/:path*",
    "/settings/:path*",
    "/history/:path*",
    "/chat/:path*",
    "/upgrade",
    "/checkout",
    "/login",
    "/signup",
  ],
};
