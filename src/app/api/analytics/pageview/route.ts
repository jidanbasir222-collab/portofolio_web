import { NextRequest, NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getHashedClientIp } from "@/lib/api-helpers";
import { checkMemoryRateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    if (!isDatabaseConfigured()) {
      return NextResponse.json({ tracked: false }, { status: 200 });
    }

    const ipHash = getHashedClientIp(req);
    const rate = checkMemoryRateLimit(`pv:${ipHash}`, 60, 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json({ tracked: false }, { status: 200 });
    }

    const body = (await req.json().catch(() => ({}))) as {
      path?: string;
      locale?: string;
      referrer?: string;
    };

    const rawPath = typeof body.path === "string" ? body.path.slice(0, 200) : "/";
    if (rawPath.startsWith("/admin")) {
      return NextResponse.json({ tracked: false }, { status: 200 });
    }

    const ua = req.headers.get("user-agent") || "";
    const deviceType = /mobile|android|iphone|ipad/i.test(ua)
      ? /ipad|tablet/i.test(ua)
        ? "tablet"
        : "mobile"
      : "desktop";

    await prisma.pageView.create({
      data: {
        path: rawPath,
        locale: body.locale === "id" ? "id" : "en",
        referrer: typeof body.referrer === "string" ? body.referrer.slice(0, 500) : null,
        deviceType,
        ipHash,
      },
    });

    return NextResponse.json({ tracked: true }, { status: 201 });
  } catch {
    return NextResponse.json({ tracked: false }, { status: 200 });
  }
}
