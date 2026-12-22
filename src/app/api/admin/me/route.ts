import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api-helpers";

export async function GET() {
  const { session, errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;
  return NextResponse.json({ admin: session });
}
