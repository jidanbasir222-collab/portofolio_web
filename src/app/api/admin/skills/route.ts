import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { skillSchema } from "@/lib/validation";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const categories = await prisma.skillCategory.findMany({
    include: { skills: { orderBy: { sortOrder: "asc" } } },
    orderBy: { sortOrder: "asc" },
  });
  return NextResponse.json({ categories });
}

export async function POST(req: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const parsed = skillSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const created = await prisma.skill.create({
      data: {
        ...parsed.data,
        logoUrl: parsed.data.logoUrl || null,
      },
    });
    revalidatePath("/");
    revalidatePath("/admin/skills");
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("Create skill error:", err);
    return jsonError("Failed to create skill", 500);
  }
}
