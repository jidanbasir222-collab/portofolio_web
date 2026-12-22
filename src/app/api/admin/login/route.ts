import { NextRequest, NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { createSessionToken, setAdminSessionCookie, verifyPassword } from "@/lib/auth";
import { loginSchema } from "@/lib/validation";
import { checkMemoryRateLimit } from "@/lib/rate-limit";
import { getHashedClientIp, jsonError } from "@/lib/api-helpers";

export async function POST(req: NextRequest) {
  try {
    const ipHash = getHashedClientIp(req);
    const rate = checkMemoryRateLimit(`login:${ipHash}`, 8, 15 * 60 * 1000);
    if (!rate.allowed) {
      return jsonError(
        `Too many login attempts. Please wait ${rate.retryAfterSeconds} seconds.`,
        429
      );
    }

    if (!isDatabaseConfigured()) {
      return jsonError("Database is not configured.", 503);
    }

    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Invalid email or password format.", 400);
    }

    const admin = await prisma.adminUser.findUnique({
      where: { email: parsed.data.email.toLowerCase() },
    });

    if (!admin) {
      return jsonError("Invalid credentials.", 401);
    }

    const valid = await verifyPassword(parsed.data.password, admin.passwordHash);
    if (!valid) {
      return jsonError("Invalid credentials.", 401);
    }

    const token = await createSessionToken({
      sub: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
    });

    const isSecure =
      req.nextUrl.protocol === "https:" ||
      req.headers.get("x-forwarded-proto") === "https";

    await setAdminSessionCookie(token, isSecure);

    await prisma.adminUser.update({
      where: { id: admin.id },
      data: { lastLoginAt: new Date() },
    });

    return NextResponse.json({
      success: true,
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    });
  } catch (err) {
    console.error("Admin login error:", err);
    return jsonError("Authentication error.", 500);
  }
}
