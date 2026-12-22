import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { educationSchema } from "@/lib/validation";
import { safeJsonParse } from "@/lib/utils";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const items = await prisma.education.findMany({ orderBy: { sortOrder: "asc" } });
  return NextResponse.json({
    items: items.map((e) => ({
      ...e,
      highlightsEn: safeJsonParse<string[]>(e.highlightsEn, []),
      highlightsId: safeJsonParse<string[]>(e.highlightsId, []),
    })),
  });
}

export async function POST(req: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const parsed = educationSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const { highlightsEn, highlightsId, ...rest } = parsed.data;
    const created = await prisma.education.create({
      data: {
        ...rest,
        imageUrl: rest.imageUrl || null,
        highlightsEn: JSON.stringify(highlightsEn),
        highlightsId: JSON.stringify(highlightsId),
      },
    });
    revalidatePath("/");
    revalidatePath("/admin/education");
    return NextResponse.json({ ...created, highlightsEn, highlightsId }, { status: 201 });
  } catch (err) {
    console.error("Create education error:", err);
    return jsonError("Failed to create education", 500);
  }
}
