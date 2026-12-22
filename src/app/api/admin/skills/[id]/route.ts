import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { skillSchema } from "@/lib/validation";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const body = await req.json();
    const parsed = skillSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const updated = await prisma.skill.update({
      where: { id },
      data: {
        ...parsed.data,
        logoUrl: parsed.data.logoUrl || null,
      },
    });
    revalidatePath("/");
    revalidatePath("/admin/skills");
    return NextResponse.json(updated);
  } catch (err) {
    console.error("Update skill error:", err);
    return jsonError("Failed to update skill", 500);
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    await prisma.skill.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/admin/skills");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete skill error:", err);
    return jsonError("Failed to delete skill", 500);
  }
}
