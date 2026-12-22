"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink, FolderGit2 } from "lucide-react";
import { GitHubIcon } from "@/components/common/brand-icons";
import { useApp } from "@/components/providers/app-providers";
import type { ProjectDTO } from "@/lib/data";

interface CategoryItem {
  id: string;
  slug: string;
  nameEn: string;
  nameId: string;
}

export function ProjectsSection({
  projects,
  categories,
}: {
  projects: ProjectDTO[];
  categories: CategoryItem[];
}) {
  const { locale, t, reducedMotion } = useApp();
  const [selectedSlug, setSelectedSlug] = useState("all");

  const filtered = useMemo(() => {
    if (selectedSlug === "all") return projects;
    return projects.filter((project) => project.category.slug === selectedSlug);
  }, [projects, selectedSlug]);

  const filters = [
    { id: "all", label: t.projects.allProjects },
    ...categories.map((category) => ({
      id: category.slug,
      label: locale === "id" ? category.nameId : category.nameEn,
    })),
  ];

  return (
    <section id="projects" className="portfolio-section portfolio-work relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.12em] text-[var(--accent-secondary)]">
              {t.projects.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl">
              {t.projects.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {t.projects.subtitle}
            </p>
          </div>

          <div className="work-filters flex flex-wrap" role="group" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={selectedSlug === filter.id}
                onClick={() => setSelectedSlug(filter.id)}
                className="work-filter cursor-pointer"
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-12 border-t border-[var(--border)] py-8 text-sm text-[var(--text-muted)]">
            {t.projects.emptyState}
          </p>
        ) : (
          <motion.div layout={!reducedMotion} className="work-index">
            {filtered.map((project, index) => {
              const categoryName = locale === "id" ? project.category.nameId : project.category.nameEn;
              const shortDesc = locale === "id" ? project.shortDescId : project.shortDescEn;
              const statusLabel = t.projects.statuses[project.status] || project.status;
              const isFeatured = index === 0;
              const isReversed = index > 0 && index % 2 === 0;

              return (
                <motion.article
                  key={project.id}
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`work-entry${isFeatured ? " work-entry--featured" : ""}${isReversed ? " work-entry--reverse" : ""}`}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className={`work-visual${project.thumbnailUrl ? "" : " work-visual--type"}`}
                    aria-label={`${t.projects.viewCaseStudy}: ${project.title}`}
                  >
                    {project.thumbnailUrl ? (
                      <img src={project.thumbnailUrl} alt={project.title} loading={index > 0 ? "lazy" : "eager"} />
                    ) : (
                      <>
                        <span className="work-visual__top">
                          <span>{categoryName}</span>
                          <FolderGit2 aria-hidden="true" size={18} />
                        </span>
                        <span className="work-visual__bottom">
                          <span>{project.techStack.slice(0, 3).join(" · ")}</span>
                          {project.year && <span>{project.year}</span>}
                        </span>
                      </>
                    )}
                  </Link>

                  <div className="work-entry__copy">
                    <div className="work-entry__meta">
                      <span className="work-entry__category">{categoryName}</span>
                      <span>{statusLabel}</span>
                      {project.year && <span>{project.year}</span>}
                    </div>
                    <h3 className="work-entry__title font-display">
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <p className="work-entry__description">{shortDesc}</p>

                    {project.techStack.length > 0 && (
                      <div
                        className="work-entry__stack"
                        aria-label={locale === "id" ? "Teknologi yang digunakan" : "Technologies used"}
                      >
                        {project.techStack.slice(0, 6).map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>
                    )}

                    <div className="work-entry__actions">
                      <Link href={`/projects/${project.slug}`}>
                        <span>{t.projects.viewCaseStudy}</span>
                        <ArrowUpRight aria-hidden="true" size={15} />
                      </Link>
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <span>{t.caseStudy.viewLive}</span>
                          <ExternalLink aria-hidden="true" size={13} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <GitHubIcon />
                          <span>{t.projects.githubRepo}</span>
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
