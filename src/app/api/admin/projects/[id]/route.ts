import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { projectSchema } from "@/lib/validation";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const body = await req.json();
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const { images, featuresEn, featuresId, techStack, ...rest } = parsed.data;

    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) return jsonError("Project not found", 404);

    const slugConflict = await prisma.project.findFirst({
      where: { slug: rest.slug, id: { not: id } },
    });
    if (slugConflict) return jsonError("Slug already in use by another project", 409);

    const updated = await prisma.$transaction(async (tx) => {
      if (images) {
        await tx.projectImage.deleteMany({ where: { projectId: id } });
      }
      return tx.project.update({
        where: { id },
        data: {
          ...rest,
          thumbnailUrl: rest.thumbnailUrl || null,
          githubUrl: rest.githubUrl || null,
          liveUrl: rest.liveUrl || null,
          featuresEn: JSON.stringify(featuresEn),
          featuresId: JSON.stringify(featuresId),
          techStack: JSON.stringify(techStack),
          images: images?.length
            ? {
                create: images.map((img, i) => ({
                  url: img.url,
                  captionEn: img.captionEn || null,
                  captionId: img.captionId || null,
                  sortOrder: img.sortOrder ?? i,
                })),
              }
            : undefined,
        },
        include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
      });
    });

    revalidatePath("/");
    revalidatePath(`/projects/${existing.slug}`);
    revalidatePath(`/projects/${updated.slug}`);
    revalidatePath("/admin/projects");

    return NextResponse.json({
      ...updated,
      featuresEn,
      featuresId,
      techStack,
    });
  } catch (err) {
    console.error("Update project error:", err);
    return jsonError("Failed to update project", 500);
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await params;
    const deleted = await prisma.project.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath(`/projects/${deleted.slug}`);
    revalidatePath("/admin/projects");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete project error:", err);
    return jsonError("Failed to delete project", 500);
  }
}
