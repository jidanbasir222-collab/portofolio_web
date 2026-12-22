import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { certificateSchema } from "@/lib/validation";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const body = await req.json();
    const parsed = certificateSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const updated = await prisma.certificate.update({
      where: { id },
      data: {
        ...parsed.data,
        credentialId: parsed.data.credentialId || null,
        verificationUrl: parsed.data.verificationUrl || null,
        imageUrl: parsed.data.imageUrl || null,
        descriptionEn: parsed.data.descriptionEn || null,
        descriptionId: parsed.data.descriptionId || null,
      },
    });
    revalidatePath("/");
    revalidatePath("/admin/certificates");
    return NextResponse.json(updated);
  } catch (err) {
    console.error("Update certificate error:", err);
    return jsonError("Failed to update certificate", 500);
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    await prisma.certificate.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/admin/certificates");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete certificate error:", err);
    return jsonError("Failed to delete certificate", 500);
  }
}
