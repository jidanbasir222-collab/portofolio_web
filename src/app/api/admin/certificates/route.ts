import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { certificateSchema } from "@/lib/validation";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const items = await prisma.certificate.findMany({ orderBy: { sortOrder: "asc" } });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const parsed = certificateSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const created = await prisma.certificate.create({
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
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("Create certificate error:", err);
    return jsonError("Failed to create certificate", 500);
  }
}
