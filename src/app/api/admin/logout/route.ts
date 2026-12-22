import { NextRequest, NextResponse } from "next/server";
import { clearAdminSessionCookie } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const isSecure =
    req.nextUrl.protocol === "https:" ||
    req.headers.get("x-forwarded-proto") === "https";
  await clearAdminSessionCookie(isSecure);
  return NextResponse.json({ success: true });
}
