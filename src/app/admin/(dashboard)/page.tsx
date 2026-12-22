import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArrowUpRight, Award, Eye, FolderGit2, Mail, Cpu } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [
    projectCount,
    skillCount,
    certificateCount,
    unreadCount,
    totalViews,
    recentMessages,
    recentProjects,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.skill.count(),
    prisma.certificate.count(),
    prisma.contactMessage.count({ where: { status: "UNREAD" } }),
    prisma.pageView.count(),
    prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.project.findMany({ orderBy: { updatedAt: "desc" }, take: 5, include: { category: true } }),
  ]);

  const stats = [
    { label: "Total Projects", value: projectCount, icon: FolderGit2, href: "/admin/projects" },
    { label: "Skills Listed", value: skillCount, icon: Cpu, href: "/admin/skills" },
    { label: "Unread Messages", value: unreadCount, icon: Mail, href: "/admin/messages" },
    { label: "Recorded Page Views", value: totalViews, icon: Eye, href: "/admin/analytics" },
    { label: "Certificates", value: certificateCount, icon: Award, href: "/admin/certificates" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Manage your portfolio content, projects, bilingual copy, media assets, and visitor analytics.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--accent)]"
            >
              <div className="flex items-center justify-between text-[var(--text-muted)]">
                <Icon className="h-4 w-4 text-[var(--accent)]" />
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <p className="mt-4 font-display text-3xl font-bold text-[var(--text)]">{stat.value}</p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{stat.label}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Messages */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Recent Contact Messages</h2>
            <Link href="/admin/messages" className="font-mono text-xs text-[var(--accent)] hover:underline">
              View All
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <p className="mt-6 text-sm text-[var(--text-muted)]">No contact messages received yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-[var(--border)]">
              {recentMessages.map((msg) => (
                <li key={msg.id} className="py-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[var(--text)]">{msg.subject}</p>
                    <p className="truncate text-xs text-[var(--text-muted)]">
                      {msg.name} ({msg.email})
                    </p>
                  </div>
                  <Badge variant={msg.status === "UNREAD" ? "cyan" : "muted"}>{msg.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent Projects */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Projects</h2>
            <Link href="/admin/projects" className="font-mono text-xs text-[var(--accent)] hover:underline">
              Manage Projects
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-[var(--border)]">
            {recentProjects.map((p) => (
              <li key={p.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[var(--text)]">{p.title}</p>
                  <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                    {p.category.nameEn} · /projects/{p.slug}
                  </p>
                </div>
                <Badge variant={p.status === "COMPLETED" ? "success" : "accent"}>{p.status}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
