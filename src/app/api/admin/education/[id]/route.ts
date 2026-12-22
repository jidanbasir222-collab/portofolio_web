import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { educationSchema } from "@/lib/validation";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const body = await req.json();
    const parsed = educationSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const { highlightsEn, highlightsId, ...rest } = parsed.data;
    const updated = await prisma.education.update({
      where: { id },
      data: {
        ...rest,
        imageUrl: rest.imageUrl || null,
        highlightsEn: JSON.stringify(highlightsEn),
        highlightsId: JSON.stringify(highlightsId),
      },
    });
    revalidatePath("/");
    revalidatePath("/admin/education");
    return NextResponse.json({ ...updated, highlightsEn, highlightsId });
  } catch (err) {
    console.error("Update education error:", err);
    return jsonError("Failed to update education", 500);
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    await prisma.education.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/admin/education");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete education error:", err);
    return jsonError("Failed to delete education", 500);
  }
}
