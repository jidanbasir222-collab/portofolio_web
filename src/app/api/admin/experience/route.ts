import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { experienceSchema } from "@/lib/validation";
import { safeJsonParse } from "@/lib/utils";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const items = await prisma.experience.findMany({ orderBy: { sortOrder: "asc" } });
  return NextResponse.json({
    items: items.map((e) => ({
      ...e,
      responsibilitiesEn: safeJsonParse<string[]>(e.responsibilitiesEn, []),
      responsibilitiesId: safeJsonParse<string[]>(e.responsibilitiesId, []),
      techStack: safeJsonParse<string[]>(e.techStack, []),
    })),
  });
}

export async function POST(req: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const parsed = experienceSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const { responsibilitiesEn, responsibilitiesId, techStack, ...rest } = parsed.data;
    const created = await prisma.experience.create({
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
    return NextResponse.json({ ...created, responsibilitiesEn, responsibilitiesId, techStack }, { status: 201 });
  } catch (err) {
    console.error("Create experience error:", err);
    return jsonError("Failed to create experience", 500);
  }
}
