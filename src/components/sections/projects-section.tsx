"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink, FolderGit2 } from "lucide-react";
import { GitHubIcon } from "@/components/common/brand-icons";
import { useApp } from "@/components/providers/app-providers";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ProjectDTO } from "@/lib/data";

interface CategoryItem {
  id: string;
  slug: string;
  nameEn: string;
  nameId: string;
}

function getStatusVariant(status: ProjectDTO["status"]): "success" | "accent" | "cyan" | "muted" {
  switch (status) {
    case "COMPLETED":
      return "success";
    case "IN_DEVELOPMENT":
      return "cyan";
    case "CONCEPT":
      return "accent";
    default:
      return "muted";
  }
}

export function ProjectsSection({
  projects,
  categories,
}: {
  projects: ProjectDTO[];
  categories: CategoryItem[];
}) {
  const { locale, t, reducedMotion } = useApp();
  const [selectedSlug, setSelectedSlug] = useState<string>("all");

  const filtered = useMemo(() => {
    if (selectedSlug === "all") return projects;
    return projects.filter((p) => p.category.slug === selectedSlug);
  }, [projects, selectedSlug]);

  return (
    <section id="projects" className="relative border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-secondary)]">
              {t.projects.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl">
              {t.projects.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {t.projects.subtitle}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedSlug === "all"}
              onClick={() => setSelectedSlug("all")}
              className={cn(
                "rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer",
                selectedSlug === "all"
                  ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--text)]"
                  : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              )}
            >
              {t.projects.allProjects}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedSlug === cat.slug}
                onClick={() => setSelectedSlug(cat.slug)}
                className={cn(
                  "rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer",
                  selectedSlug === cat.slug
                    ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--text)]"
                    : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                )}
              >
                {locale === "id" ? cat.nameId : cat.nameEn}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-xl border border-dashed border-[var(--border)] p-12 text-center text-sm text-[var(--text-muted)]">
            {t.projects.emptyState}
          </div>
        ) : (
          <motion.div
            layout={!reducedMotion}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((project, index) => {
              const isHeroCard = project.featured && index === 0 && selectedSlug === "all";
              const categoryName = locale === "id" ? project.category.nameId : project.category.nameEn;
              const shortDesc = locale === "id" ? project.shortDescId : project.shortDescEn;
              const statusLabel = t.projects.statuses[project.status] || project.status;

              return (
                <motion.article
                  key={project.id}
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.38, delay: reducedMotion ? 0 : Math.min(index * 0.05, 0.25) }}
                  className={cn(
                    "group flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/60",
                    isHeroCard && "md:col-span-2 lg:col-span-2"
                  )}
                >
                  <div>
                    {/* Thumbnail with reveal & hover scale */}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="relative block aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-secondary)]"
                    >
                      {project.thumbnailUrl ? (
                        <img
                          src={project.thumbnailUrl}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          loading={index > 0 ? "lazy" : "eager"}
                        />
                      ) : (
                        <div className="bg-editorial-grid flex h-full w-full flex-col justify-between p-5">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                              {categoryName}
                            </span>
                            <FolderGit2 className="h-5 w-5 text-[var(--accent)] opacity-80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>
                          <div>
                            <p className="font-display text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                              {project.title}
                            </p>
                            <p className="mt-1 line-clamp-1 font-mono text-xs text-[var(--accent-secondary)]">
                              {project.techStack.slice(0, 4).join(" · ")}
                            </p>
                          </div>
                        </div>
                      )}
                    </Link>

                    <div className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                          {categoryName}
                        </span>
                        <Badge variant={getStatusVariant(project.status)}>{statusLabel}</Badge>
                      </div>

                      <Link href={`/projects/${project.slug}`} className="mt-3 block">
                        <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                          {project.title}
                        </h3>
                      </Link>

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] line-clamp-3">
                        {shortDesc}
                      </p>

                      {/* Tech Stack Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[var(--border)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] px-6 py-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                    >
                      <span>{t.projects.viewCaseStudy}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                        >
                          <GitHubIcon className="h-3 w-3" />
                          <span>{t.projects.githubRepo}</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-2.5 py-1 font-mono text-[11px] text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/20"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>{t.projects.liveDemo}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
