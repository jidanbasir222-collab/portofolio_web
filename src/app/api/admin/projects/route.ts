import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { projectSchema } from "@/lib/validation";
import { safeJsonParse } from "@/lib/utils";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const [projects, categories] = await Promise.all([
    prisma.project.findMany({
      include: {
        category: true,
        images: { orderBy: { sortOrder: "asc" } },
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    }),
    prisma.projectCategory.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return NextResponse.json({
    categories,
    projects: projects.map((p) => ({
      ...p,
      featuresEn: safeJsonParse<string[]>(p.featuresEn, []),
      featuresId: safeJsonParse<string[]>(p.featuresId, []),
      techStack: safeJsonParse<string[]>(p.techStack, []),
    })),
  });
}

export async function POST(req: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const { images, featuresEn, featuresId, techStack, ...rest } = parsed.data;

    const existingSlug = await prisma.project.findUnique({ where: { slug: rest.slug } });
    if (existingSlug) {
      return jsonError("A project with this slug already exists.", 409);
    }

    const created = await prisma.project.create({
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
      include: { category: true, images: true },
    });

    revalidatePath("/");
    revalidatePath(`/projects/${created.slug}`);
    revalidatePath("/admin/projects");

    return NextResponse.json(
      {
        ...created,
        featuresEn,
        featuresId,
        techStack,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create project error:", err);
    return jsonError("Failed to create project", 500);
  }
}
