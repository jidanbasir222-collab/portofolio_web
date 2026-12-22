import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { profileSchema } from "@/lib/validation";
import { safeJsonParse } from "@/lib/utils";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const profile = await prisma.profile.findFirst();
  if (!profile) {
    return jsonError("Profile not found", 404);
  }

  return NextResponse.json({
    ...profile,
    strengthsEn: safeJsonParse<string[]>(profile.strengthsEn, []),
    strengthsId: safeJsonParse<string[]>(profile.strengthsId, []),
    interestsEn: safeJsonParse<string[]>(profile.interestsEn, []),
    interestsId: safeJsonParse<string[]>(profile.interestsId, []),
  });
}

export async function PUT(req: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const parsed = profileSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    const existing = await prisma.profile.findFirst();
    const data = {
      ...parsed.data,
      strengthsEn: JSON.stringify(parsed.data.strengthsEn),
      strengthsId: JSON.stringify(parsed.data.strengthsId),
      interestsEn: JSON.stringify(parsed.data.interestsEn),
      interestsId: JSON.stringify(parsed.data.interestsId),
      avatarUrl: parsed.data.avatarUrl || null,
      cvUrl: parsed.data.cvUrl || null,
      phone: parsed.data.phone || null,
      whatsapp: parsed.data.whatsapp || null,
    };

    const updated = existing
      ? await prisma.profile.update({ where: { id: existing.id }, data })
      : await prisma.profile.create({ data });

    revalidatePath("/");
    revalidatePath("/admin/profile");

    return NextResponse.json({
      ...updated,
      strengthsEn: parsed.data.strengthsEn,
      strengthsId: parsed.data.strengthsId,
      interestsEn: parsed.data.interestsEn,
      interestsId: parsed.data.interestsId,
    });
  } catch (err) {
    console.error("Update profile error:", err);
    return jsonError("Failed to update profile", 500);
  }
}
