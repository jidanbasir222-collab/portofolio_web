"use client";

import React from "react";
import { motion } from "motion/react";
import { Activity, AlertCircle, ArrowUpRight, GitFork, Star } from "lucide-react";
import { GitHubIcon } from "@/components/common/brand-icons";
import { useApp } from "@/components/providers/app-providers";
import type { GitHubPortfolioPayload } from "@/lib/github";

export function GitHubSection({ data }: { data: GitHubPortfolioPayload }) {
  const { t, reducedMotion } = useApp();

  return (
    <section id="github" className="relative border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-secondary)]">
              {t.github.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              {t.github.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {t.github.subtitle}
            </p>
          </div>

          {data.username && (
            <a
              href={data.user?.htmlUrl || `https://github.com/${data.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 self-start rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{t.github.visitProfile}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </motion.div>

        {data.status !== "ok" || !data.user ? (
          <div className="mt-10 flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-sm text-[var(--text-muted)]">
            <AlertCircle className="mt-0.5 h-5 w-5 text-amber-400 shrink-0" />
            <div>
              <p className="font-medium text-[var(--text)]">
                {data.status === "rate_limited" ? t.github.rateLimited : t.github.unavailable}
              </p>
              {data.username && (
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                  github.com/{data.username}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Public Repositories */}
            <div className="lg:col-span-8">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  {t.github.featuredRepos} ({data.user.publicRepos})
                </h3>
                <span className="font-mono text-xs text-[var(--accent-secondary)]">
                  @{data.user.login}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {data.repos.map((repo, idx) => (
                  <motion.a
                    key={repo.id}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.3, delay: reducedMotion ? 0 : idx * 0.04 }}
                    className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)]/60"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
                          {repo.name}
                        </h4>
                        <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)] line-clamp-2">
                        {repo.description || "Public repository"}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                      <span>{repo.language || "Code"}</span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3 text-amber-400" />
                          {repo.stargazersCount}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3 w-3" />
                          {repo.forksCount}
                        </span>
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Recent Public Activity */}
            <div className="lg:col-span-4">
              <div className="mb-4 flex items-center gap-2">
                <Activity className="h-3.5 w-3.5 text-[var(--accent)]" />
                <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  {t.github.recentActivity}
                </h3>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                {data.events.length === 0 ? (
                  <p className="text-xs text-[var(--text-muted)]">{t.github.noActivity}</p>
                ) : (
                  <ul className="space-y-4">
                    {data.events.map((ev) => (
                      <li
                        key={ev.id}
                        className="border-b border-[var(--border)] pb-3 last:border-b-0 last:pb-0"
                      >
                        <p className="text-xs font-medium text-[var(--text)]">{ev.summary}</p>
                        <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                          {ev.createdAt ? new Date(ev.createdAt).toLocaleDateString() : ""}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
