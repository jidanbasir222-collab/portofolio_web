import { NextResponse } from "next/server";
import { fetchGitHubPortfolioData } from "@/lib/github";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export async function GET() {
  let username = process.env.GITHUB_USERNAME || "";
  if (isDatabaseConfigured()) {
    try {
      const profile = await prisma.profile.findFirst({ select: { githubUsername: true } });
      if (profile?.githubUsername) {
        username = profile.githubUsername;
      }
    } catch {
      // Fallback to env username
    }
  }

  const data = await fetchGitHubPortfolioData(username);
  return NextResponse.json(data);
}
