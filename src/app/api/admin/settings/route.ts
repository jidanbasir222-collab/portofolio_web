import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { siteSettingsSchema, socialLinkSchema } from "@/lib/validation";
import { safeJsonParse } from "@/lib/utils";
import { z } from "zod";

const updateSettingsPayloadSchema = z.object({
  settings: siteSettingsSchema,
  socialLinks: z.array(socialLinkSchema).optional(),
});

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const [settings, socialLinks] = await Promise.all([
    prisma.siteSettings.findFirst(),
    prisma.socialLink.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return NextResponse.json({
    settings: settings
      ? {
          ...settings,
          sectionOrder: safeJsonParse<string[]>(settings.sectionOrder, []),
          sectionVisibility: safeJsonParse<Record<string, boolean>>(settings.sectionVisibility, {}),
        }
      : null,
    socialLinks,
  });
}

export async function PUT(req: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const parsed = updateSettingsPayloadSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const { settings, socialLinks } = parsed.data;
    const existing = await prisma.siteSettings.findFirst();

    const data = {
      ...settings,
      ogImageUrl: settings.ogImageUrl || null,
      canonicalUrl: settings.canonicalUrl || null,
      sectionOrder: JSON.stringify(settings.sectionOrder),
      sectionVisibility: JSON.stringify(settings.sectionVisibility),
    };

    const updatedSettings = existing
      ? await prisma.siteSettings.update({ where: { id: existing.id }, data })
      : await prisma.siteSettings.create({ data });

    if (socialLinks) {
      for (const link of socialLinks) {
        await prisma.socialLink.upsert({
          where: { platform: link.platform },
          update: link,
          create: link,
        });
      }
    }

    const latestSocials = await prisma.socialLink.findMany({ orderBy: { sortOrder: "asc" } });

    revalidatePath("/");
    revalidatePath("/admin/settings");

    return NextResponse.json({
      settings: {
        ...updatedSettings,
        sectionOrder: settings.sectionOrder,
        sectionVisibility: settings.sectionVisibility,
      },
      socialLinks: latestSocials,
    });
  } catch (err) {
    console.error("Update settings error:", err);
    return jsonError("Failed to update settings", 500);
  }
}
