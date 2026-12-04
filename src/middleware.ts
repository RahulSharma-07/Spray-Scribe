import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Get the JWT token — this runs in Edge runtime without importing Prisma/bcrypt
  const token = await getToken({
    req,
    secret: process.env.AUTH_SECRET,
  });

  const isLoggedIn = !!token;
  const role = (token as any)?.role;

  const protectedRoutes = ["/dashboard", "/tools", "/library", "/settings", "/history", "/admin", "/chat", "/upgrade", "/checkout"];
  const authRoutes      = ["/login", "/signup"];

  const isProtected = protectedRoutes.some(route => pathname.startsWith(route));
  const isAuthRoute  = authRoutes.some(route => pathname.startsWith(route));

  // Redirect unauthenticated users away from protected routes
  if (isProtected && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Force admins to admin panel if they try to access user-facing routes
  if (isProtected && isLoggedIn && role === "ADMIN" && !pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/admin/dashboard", req.url));
  }

  // Redirect already-logged-in users away from auth pages
  if (isAuthRoute && isLoggedIn) {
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
