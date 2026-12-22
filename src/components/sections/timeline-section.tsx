"use client";

import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Briefcase, GraduationCap, MapPin, Rocket } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { EducationDTO, ExperienceDTO } from "@/lib/data";

type TimelineFilter = "all" | "experience" | "education";

export function TimelineSection({
  experiences,
  educations,
}: {
  experiences: ExperienceDTO[];
  educations: EducationDTO[];
}) {
  const { locale, t, reducedMotion } = useApp();
  const [filter, setFilter] = useState<TimelineFilter>("all");

  const items = useMemo(() => {
    const eduItems = educations.map((edu) => ({
      kind: "education" as const,
      id: `edu-${edu.id}`,
      title: locale === "id" ? edu.degreeId : edu.degreeEn,
      subtitle: `${edu.institution} — ${locale === "id" ? edu.fieldId : edu.fieldEn}`,
      location: edu.location,
      period: `${edu.startDate}${edu.endDate ? ` — ${edu.isCurrent ? t.timeline.present : edu.endDate}` : ""}`,
      badge: locale === "id" ? "Pendidikan" : "Education",
      description: locale === "id" ? edu.descriptionId : edu.descriptionEn,
      bullets: locale === "id" ? edu.highlightsId : edu.highlightsEn,
      techStack: [] as string[],
      imageUrl: edu.imageUrl,
      sortOrder: edu.sortOrder,
    }));

    const expItems = experiences.map((exp) => ({
      kind: "experience" as const,
      expType: exp.type,
      id: `exp-${exp.id}`,
      title: locale === "id" ? exp.roleId : exp.roleEn,
      subtitle: exp.organization,
      location: exp.location,
      period: `${exp.startDate}${exp.endDate ? ` — ${exp.isCurrent ? t.timeline.present : exp.endDate}` : ""}`,
      badge: t.timeline.types[exp.type] || exp.type,
      description: locale === "id" ? exp.descriptionId : exp.descriptionEn,
      bullets: locale === "id" ? exp.responsibilitiesId : exp.responsibilitiesEn,
      techStack: exp.techStack,
      imageUrl: exp.imageUrl,
      sortOrder: exp.sortOrder + 10,
    }));

    if (filter === "education") return eduItems;
    if (filter === "experience") return expItems;
    return [...eduItems, ...expItems];
  }, [educations, experiences, filter, locale, t]);

  return (
    <section id="experience" className="relative border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              {t.timeline.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl">
              {t.timeline.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {t.timeline.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Timeline filter">
            {(
              [
                { id: "all", label: t.timeline.combinedTab },
                { id: "experience", label: t.timeline.experienceTab },
                { id: "education", label: t.timeline.educationTab },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer",
                  filter === tab.id
                    ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--text)]"
                    : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative mt-12 pl-6 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--accent-secondary)]/60 to-[var(--border)] sm:left-3"
          />

          <div className="space-y-8">
            {items.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, x: -18 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: reducedMotion ? 0 : idx * 0.05 }}
                className="relative"
              >
                {/* Node Dot */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[22px] top-6 flex h-5 w-5 items-center justify-center rounded-full border bg-[var(--bg)] sm:-left-[34px]",
                    item.kind === "education"
                      ? "border-[var(--accent-secondary)] text-[var(--accent-secondary)]"
                      : item.expType === "CAREER_GOAL"
                      ? "border-emerald-400 text-emerald-400"
                      : "border-[var(--accent)] text-[var(--accent)]"
                  )}
                >
                  {item.kind === "education" ? (
                    <GraduationCap className="h-2.5 w-2.5" />
                  ) : item.expType === "CAREER_GOAL" ? (
                    <Rocket className="h-2.5 w-2.5" />
                  ) : (
                    <Briefcase className="h-2.5 w-2.5" />
                  )}
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-[var(--border-strong)] sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={item.kind === "education" ? "cyan" : "accent"}>
                          {item.badge}
                        </Badge>
                        {item.period && (
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            {item.period}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-[var(--text)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--accent-secondary)]">
                        {item.subtitle}
                      </p>
                    </div>

                    {item.location && (
                      <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{item.location}</span>
                      </div>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.description}
                  </p>

                  {item.bullets.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-sm text-[var(--text)]">
                      {item.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 rounded-full bg-[var(--accent)] shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.techStack.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[var(--border)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.imageUrl && (
                    <div className="mt-5 overflow-hidden rounded-lg border border-[var(--border)]">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="max-h-60 w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
