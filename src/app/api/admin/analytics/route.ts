import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-helpers";

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const [
    totalViews,
    views7d,
    recentViews,
    unreadMessages,
    totalMessages,
    projectCount,
    skillCount,
    certificateCount,
  ] = await Promise.all([
    prisma.pageView.count(),
    prisma.pageView.count({ where: { createdAt: { gte: sevenDaysAgo } } }),
    prisma.pageView.findMany({
      where: { createdAt: { gte: thirtyDaysAgo } },
      select: { path: true, deviceType: true, locale: true, createdAt: true },
      orderBy: { createdAt: "asc" },
    }),
    prisma.contactMessage.count({ where: { status: "UNREAD" } }),
    prisma.contactMessage.count(),
    prisma.project.count(),
    prisma.skill.count(),
    prisma.certificate.count(),
  ]);

  const dailyMap = new Map<string, number>();
  const pathMap = new Map<string, number>();
  const deviceMap = new Map<string, number>();
  const localeMap = new Map<string, number>();

  for (let i = 13; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    dailyMap.set(d.toISOString().slice(0, 10), 0);
  }

  for (const view of recentViews) {
    const day = view.createdAt.toISOString().slice(0, 10);
    if (dailyMap.has(day)) {
      dailyMap.set(day, (dailyMap.get(day) || 0) + 1);
    }
    pathMap.set(view.path, (pathMap.get(view.path) || 0) + 1);
    deviceMap.set(view.deviceType, (deviceMap.get(view.deviceType) || 0) + 1);
    localeMap.set(view.locale, (localeMap.get(view.locale) || 0) + 1);
  }

  return NextResponse.json({
    summary: {
      totalViews,
      views7d,
      unreadMessages,
      totalMessages,
      projectCount,
      skillCount,
      certificateCount,
    },
    dailyViews: Array.from(dailyMap.entries()).map(([date, count]) => ({ date, count })),
    topPaths: Array.from(pathMap.entries())
      .map(([path, count]) => ({ path, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8),
    devices: Array.from(deviceMap.entries()).map(([device, count]) => ({ device, count })),
    locales: Array.from(localeMap.entries()).map(([locale, count]) => ({ locale, count })),
  });
}
