"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Maximize2,
  ShieldAlert,
  Sparkles,
  Target,
} from "lucide-react";
import { GitHubIcon } from "@/components/common/brand-icons";
import { useApp } from "@/components/providers/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CommandPalette } from "@/components/common/command-palette";
import { PageViewTracker } from "@/components/analytics/pageview-tracker";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { ProfileDTO, ProjectDTO, SocialLinkDTO } from "@/lib/data";

interface CaseStudyViewProps {
  project: ProjectDTO;
  allProjects: ProjectDTO[];
  prevProject: { slug: string; title: string } | null;
  nextProject: { slug: string; title: string } | null;
  profile: ProfileDTO;
  socialLinks: SocialLinkDTO[];
}

export function ProjectCaseStudyView({
  project,
  allProjects,
  prevProject,
  nextProject,
  profile,
  socialLinks,
}: CaseStudyViewProps) {
  const { locale, t } = useApp();
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  const subtitle = locale === "id" ? project.subtitleId : project.subtitleEn;
  const overview = locale === "id" ? project.overviewId : project.overviewEn;
  const background = locale === "id" ? project.backgroundId : project.backgroundEn;
  const problem = locale === "id" ? project.problemId : project.problemEn;
  const objectives = locale === "id" ? project.objectivesId : project.objectivesEn;
  const role = locale === "id" ? project.roleId : project.roleEn;
  const processText = locale === "id" ? project.processId : project.processEn;
  const challenges = locale === "id" ? project.challengesId : project.challengesEn;
  const solutions = locale === "id" ? project.solutionsId : project.solutionsEn;
  const outcomes = locale === "id" ? project.outcomesId : project.outcomesEn;
  const features = locale === "id" ? project.featuresId : project.featuresEn;
  const categoryName = locale === "id" ? project.category.nameId : project.category.nameEn;
  const statusLabel = t.projects.statuses[project.status] || project.status;

  return (
    <div className="portfolio-case min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <PageViewTracker />
      <Navbar cvUrl={profile.cvUrl} nickname={profile.nickname} />
      <CommandPalette profile={profile} projects={allProjects} socialLinks={socialLinks} />

      <main className="pt-28 pb-24">
        <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Back Breadcrumb */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.caseStudy.backToProjects}</span>
          </Link>

          {/* Header */}
          <header className="mt-8 border-b border-[var(--border)] pb-10">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="accent">{categoryName}</Badge>
              <Badge variant="cyan">{statusLabel}</Badge>
              {project.year && (
                <span className="font-mono text-xs text-[var(--text-muted)]">{project.year}</span>
              )}
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-muted)] sm:text-xl">
              {subtitle || (locale === "id" ? project.shortDescId : project.shortDescEn)}
            </p>

            {/* External Action Links */}
            {(project.githubUrl || project.liveUrl) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>{t.caseStudy.viewGithub}</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white transition-all hover:brightness-110"
                  >
                    <span>{t.caseStudy.viewLive}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </header>

          {/* Hero Visual */}
          {project.thumbnailUrl && (
            <div className="case-hero mt-10 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]">
              <img
                src={project.thumbnailUrl}
                alt={project.title}
                className="max-h-[540px] w-full object-cover"
              />
            </div>
          )}

          {/* Metadata Summary Bento */}
          <section className="case-meta mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {t.caseStudy.myRole}
              </p>
              <p className="mt-2 text-sm font-medium text-[var(--text)]">{role || "Full Stack Developer"}</p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {t.caseStudy.categoryLabel}
              </p>
              <p className="mt-2 text-sm font-medium text-[var(--text)]">{categoryName}</p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {t.caseStudy.statusLabel}
              </p>
              <p className="mt-2 text-sm font-medium text-[var(--accent-secondary)]">{statusLabel}</p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {t.caseStudy.yearLabel}
              </p>
              <p className="mt-2 text-sm font-medium text-[var(--text)]">{project.year || "—"}</p>
            </div>
          </section>

          {/* Overview & Background */}
          <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-[var(--text)]">
                  {t.caseStudy.overview}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base whitespace-pre-line">
                  {overview}
                </p>
              </div>

              {background && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-[var(--text)]">
                    {t.caseStudy.background}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base whitespace-pre-line">
                    {background}
                  </p>
                </div>
              )}
            </div>

            {/* Tech Stack & Features Sidebar */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                  <Layers className="h-4 w-4" />
                  <span>{t.caseStudy.techStack}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {features.length > 0 && (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-secondary)]">
                    <Sparkles className="h-4 w-4" />
                    <span>{t.caseStudy.mainFeatures}</span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-[var(--text)]">
                    {features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-[var(--accent-secondary)] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </section>

          {/* Problem & Objectives */}
          {(problem || objectives) && (
            <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {problem && (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-7">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-400">
                    <ShieldAlert className="h-4 w-4" />
                    <span>{t.caseStudy.problemStatement}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] whitespace-pre-line">
                    {problem}
                  </p>
                </div>
              )}
              {objectives && (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-7">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                    <Target className="h-4 w-4" />
                    <span>{t.caseStudy.objectives}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] whitespace-pre-line">
                    {objectives}
                  </p>
                </div>
              )}
            </section>
          )}

          {/* Development Process */}
          {processText && (
            <section className="mt-12 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[var(--text)]">
                {t.caseStudy.developmentProcess}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base whitespace-pre-line">
                {processText}
              </p>
            </section>
          )}

          {/* Challenges & Solutions */}
          {(challenges || solutions) && (
            <section className="mt-12">
              <h2 className="font-display text-2xl font-bold text-[var(--text)]">
                {t.caseStudy.challengesSolutions}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                {challenges && (
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
                    <p className="font-mono text-xs uppercase tracking-wider text-rose-400">
                      {t.caseStudy.challenges}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] whitespace-pre-line">
                      {challenges}
                    </p>
                  </div>
                )}
                {solutions && (
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
                    <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                      {t.caseStudy.solutions}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] whitespace-pre-line">
                      {solutions}
                    </p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Gallery */}
          {project.images.length > 0 && (
            <section className="mt-12">
              <h2 className="font-display text-2xl font-bold text-[var(--text)]">
                {t.caseStudy.gallery}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {project.images.map((img) => {
                  const caption = locale === "id" ? img.captionId : img.captionEn;
                  return (
                    <figure
                      key={img.id}
                      className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxUrl(img.url)}
                        className="group relative block aspect-[16/10] w-full overflow-hidden cursor-pointer"
                      >
                        <img
                          src={img.url}
                          alt={caption || project.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute right-3 top-3 rounded-md border border-[var(--border-strong)] bg-[var(--bg)]/80 p-1.5 text-[var(--text)]">
                          <Maximize2 className="h-3.5 w-3.5" />
                        </span>
                      </button>
                      {caption && (
                        <figcaption className="border-t border-[var(--border)] px-4 py-2.5 text-xs text-[var(--text-muted)]">
                          {caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                })}
              </div>
            </section>
          )}

          {/* Outcomes */}
          {outcomes && (
            <section className="mt-12 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/8 p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[var(--text)]">
                {t.caseStudy.outcomes}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text)] sm:text-base whitespace-pre-line">
                {outcomes}
              </p>
            </section>
          )}

          {/* Previous / Next Navigation */}
          {(prevProject || nextProject) && (
            <nav
              aria-label="Project navigation"
              className="mt-16 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-10 sm:grid-cols-2"
            >
              {prevProject ? (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="group rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--accent)]"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    <ArrowLeft className="h-3 w-3" />
                    <span>{t.caseStudy.prevProject}</span>
                  </span>
                  <p className="mt-2 font-display text-lg font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
                    {prevProject.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}

              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="group rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 text-right transition-colors hover:border-[var(--accent)]"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    <span>{t.caseStudy.nextProject}</span>
                    <ArrowRight className="h-3 w-3" />
                  </span>
                  <p className="mt-2 font-display text-lg font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
                    {nextProject.title}
                  </p>
                </Link>
              )}
            </nav>
          )}
        </article>
      </main>

      <Footer profile={profile} socialLinks={socialLinks} />

      <Dialog open={Boolean(lightboxUrl)} onOpenChange={(open) => !open && setLightboxUrl(null)}>
        <DialogContent className="max-w-5xl p-3">
          <DialogTitle className="sr-only">{project.title}</DialogTitle>
          {lightboxUrl && (
            <img src={lightboxUrl} alt={project.title} className="max-h-[82vh] w-full rounded-lg object-contain" />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
