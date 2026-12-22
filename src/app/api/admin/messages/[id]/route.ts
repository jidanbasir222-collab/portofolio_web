import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const body = (await req.json()) as { status?: string; notes?: string };
    const allowedStatuses = new Set(["UNREAD", "READ", "REPLIED", "ARCHIVED"]);
    if (body.status && !allowedStatuses.has(body.status)) {
      return jsonError("Invalid message status", 400);
    }

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: {
        ...(body.status ? { status: body.status } : {}),
        ...(typeof body.notes === "string" ? { notes: body.notes } : {}),
      },
    });
    revalidatePath("/admin");
    revalidatePath("/admin/messages");
    return NextResponse.json(updated);
  } catch (err) {
    console.error("Update message error:", err);
    return jsonError("Failed to update message", 500);
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    await prisma.contactMessage.delete({ where: { id } });
    revalidatePath("/admin");
    revalidatePath("/admin/messages");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete message error:", err);
    return jsonError("Failed to delete message", 500);
  }
}
