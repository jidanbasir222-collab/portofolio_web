import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    await prisma.media.delete({ where: { id } });
    revalidatePath("/admin/media");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete media error:", err);
    return jsonError("Failed to delete media", 500);
  }
}
