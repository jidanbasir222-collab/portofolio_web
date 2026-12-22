import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { serviceSchema } from "@/lib/validation";
import { safeJsonParse } from "@/lib/utils";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const items = await prisma.service.findMany({ orderBy: { sortOrder: "asc" } });
  return NextResponse.json({
    items: items.map((s) => ({
      ...s,
      deliverablesEn: safeJsonParse<string[]>(s.deliverablesEn, []),
      deliverablesId: safeJsonParse<string[]>(s.deliverablesId, []),
    })),
  });
}

export async function POST(req: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const parsed = serviceSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const { deliverablesEn, deliverablesId, ...rest } = parsed.data;
    const created = await prisma.service.create({
      data: {
        ...rest,
        deliverablesEn: JSON.stringify(deliverablesEn),
        deliverablesId: JSON.stringify(deliverablesId),
      },
    });
    revalidatePath("/");
    revalidatePath("/admin/services");
    return NextResponse.json({ ...created, deliverablesEn, deliverablesId }, { status: 201 });
  } catch (err) {
    console.error("Create service error:", err);
    return jsonError("Failed to create service", 500);
  }
}
