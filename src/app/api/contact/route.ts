import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { contactSchema } from "@/lib/validation";
import { checkMemoryRateLimit } from "@/lib/rate-limit";
import { getHashedClientIp, jsonError } from "@/lib/api-helpers";
import { sanitizeText } from "@/lib/utils";
import { sendContactNotificationEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const ipHash = getHashedClientIp(req);
    const memLimit = checkMemoryRateLimit(`contact:${ipHash}`, 5, 10 * 60 * 1000);
    if (!memLimit.allowed) {
      return jsonError(
        `Too many submissions. Please wait ${memLimit.retryAfterSeconds} seconds before trying again.`,
        429
      );
    }

    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400, parsed.error.flatten().fieldErrors);
    }

    // Honeypot check: silently accept to confuse bots without storing spam
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ success: true, id: "accepted" }, { status: 201 });
    }

    if (!isDatabaseConfigured()) {
      return jsonError("Database is not configured yet.", 503);
    }

    // DB-level rate limiting across serverless instances (max 5 per hour per IP hash)
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recentCount = await prisma.contactMessage.count({
      where: {
        ipHash,
        createdAt: { gte: oneHourAgo },
      },
    });
    if (recentCount >= 5) {
      return jsonError("Rate limit exceeded. Please try again later.", 429);
    }

    const cleanName = sanitizeText(parsed.data.name);
    const cleanSubject = sanitizeText(parsed.data.subject);
    const cleanProjectType = sanitizeText(parsed.data.projectType);
    const cleanMessage = sanitizeText(parsed.data.message);

    const saved = await prisma.contactMessage.create({
      data: {
        name: cleanName,
        email: parsed.data.email.trim(),
        subject: cleanSubject,
        projectType: cleanProjectType,
        message: cleanMessage,
        status: "UNREAD",
        ipHash,
        userAgent: req.headers.get("user-agent")?.slice(0, 300) || null,
      },
    });

    const emailResult = await sendContactNotificationEmail({
      name: cleanName,
      email: parsed.data.email.trim(),
      subject: cleanSubject,
      projectType: cleanProjectType,
      message: cleanMessage,
    });

    revalidatePath("/admin");
    revalidatePath("/admin/messages");

    return NextResponse.json(
      {
        success: true,
        id: saved.id,
        emailNotified: emailResult.sent,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact form submission error:", err);
    return jsonError("Failed to submit message. Please try again later.", 500);
  }
}
