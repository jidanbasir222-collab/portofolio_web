import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { z } from "zod";

const externalMediaSchema = z.object({
  filename: z.string().trim().min(1).max(200),
  url: z.string().trim().url("Must be a valid URL"),
  mimeType: z.string().trim().default("image/png"),
  folder: z.string().trim().default("general"),
  altText: z.string().trim().default(""),
});

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const items = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const parsed = externalMediaSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const media = await prisma.media.create({
      data: {
        ...parsed.data,
        sizeBytes: 0,
        storageProvider: "EXTERNAL",
      },
    });
    revalidatePath("/admin/media");
    return NextResponse.json({ media }, { status: 201 });
  } catch (err) {
    console.error("Register external media error:", err);
    return jsonError("Failed to save media record", 500);
  }
}
