import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const results: Record<string, any> = {};

  // 1. Check env vars are present
  results.DATABASE_URL_set = !!process.env.DATABASE_URL;
  results.DATABASE_URL_prefix = process.env.DATABASE_URL?.slice(0, 40) + "...";
  results.DIRECT_URL_set = !!process.env.DIRECT_URL;
  results.NODE_ENV = process.env.NODE_ENV;

  // 2. Try a simple DB query
  try {
    const userCount = await prisma.user.count();
    results.db_connected = true;
    results.user_count = userCount;
  } catch (err: any) {
    results.db_connected = false;
    results.db_error = err.message;
    results.db_error_code = err.code;
  }

  return NextResponse.json(results);
}
