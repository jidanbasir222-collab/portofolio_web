import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { experienceSchema } from "@/lib/validation";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const body = await req.json();
    const parsed = experienceSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const { responsibilitiesEn, responsibilitiesId, techStack, ...rest } = parsed.data;
    const updated = await prisma.experience.update({
      where: { id },
      data: {
        ...rest,
        imageUrl: rest.imageUrl || null,
        responsibilitiesEn: JSON.stringify(responsibilitiesEn),
        responsibilitiesId: JSON.stringify(responsibilitiesId),
        techStack: JSON.stringify(techStack),
      },
    });
    revalidatePath("/");
    revalidatePath("/admin/experience");
    return NextResponse.json({ ...updated, responsibilitiesEn, responsibilitiesId, techStack });
  } catch (err) {
    console.error("Update experience error:", err);
    return jsonError("Failed to update experience", 500);
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    await prisma.experience.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/admin/experience");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete experience error:", err);
    return jsonError("Failed to delete experience", 500);
  }
}
