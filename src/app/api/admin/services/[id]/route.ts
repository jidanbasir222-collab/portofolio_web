import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { serviceSchema } from "@/lib/validation";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const body = await req.json();
    const parsed = serviceSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const { deliverablesEn, deliverablesId, ...rest } = parsed.data;
    const updated = await prisma.service.update({
      where: { id },
      data: {
        ...rest,
        deliverablesEn: JSON.stringify(deliverablesEn),
        deliverablesId: JSON.stringify(deliverablesId),
      },
    });
    revalidatePath("/");
    revalidatePath("/admin/services");
    return NextResponse.json({ ...updated, deliverablesEn, deliverablesId });
  } catch (err) {
    console.error("Update service error:", err);
    return jsonError("Failed to update service", 500);
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    await prisma.service.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/admin/services");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete service error:", err);
    return jsonError("Failed to delete service", 500);
  }
}
