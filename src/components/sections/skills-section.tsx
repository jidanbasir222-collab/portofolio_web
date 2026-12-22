"use client";

import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  Boxes,
  Code2,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
  Wrench,
} from "lucide-react";
import { FigmaIcon } from "@/components/common/brand-icons";
import { useApp } from "@/components/providers/app-providers";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { SkillCategoryDTO } from "@/lib/data";

function SkillIcon({ iconKey, logoUrl, name }: { iconKey: string; logoUrl: string | null; name: string }) {
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt={name}
        className="h-6 w-6 rounded object-contain"
        loading="lazy"
      />
    );
  }

  const iconMap: Record<string, React.ReactNode> = {
    html: <FileCode className="h-5 w-5 text-orange-400" />,
    css: <Layers className="h-5 w-5 text-sky-400" />,
    javascript: <Code2 className="h-5 w-5 text-amber-400" />,
    typescript: <Code2 className="h-5 w-5 text-blue-400" />,
    react: <Cpu className="h-5 w-5 text-cyan-400" />,
    nextjs: <Globe className="h-5 w-5 text-[var(--text)]" />,
    tailwind: <Layers className="h-5 w-5 text-teal-400" />,
    nodejs: <Server className="h-5 w-5 text-emerald-400" />,
    express: <Server className="h-5 w-5 text-[var(--text-muted)]" />,
    api: <Boxes className="h-5 w-5 text-[var(--accent-secondary)]" />,
    shield: <ShieldCheck className="h-5 w-5 text-[var(--accent)]" />,
    php: <FileCode className="h-5 w-5 text-indigo-400" />,
    python: <Terminal className="h-5 w-5 text-yellow-400" />,
    flask: <Server className="h-5 w-5 text-[var(--text)]" />,
    mysql: <Database className="h-5 w-5 text-sky-400" />,
    prisma: <Database className="h-5 w-5 text-[var(--accent)]" />,
    reactnative: <Smartphone className="h-5 w-5 text-cyan-400" />,
    expo: <Smartphone className="h-5 w-5 text-[var(--text)]" />,
    git: <GitBranch className="h-5 w-5 text-orange-400" />,
    github: <GitBranch className="h-5 w-5 text-[var(--text)]" />,
    vscode: <Code2 className="h-5 w-5 text-blue-400" />,
    laragon: <Server className="h-5 w-5 text-sky-400" />,
    workbench: <Database className="h-5 w-5 text-indigo-400" />,
    vercel: <Globe className="h-5 w-5 text-[var(--text)]" />,
    figma: <FigmaIcon className="h-5 w-5 text-pink-400" />,
    wordpress: <Globe className="h-5 w-5 text-sky-400" />,
  };

  return iconMap[iconKey.toLowerCase()] || <Wrench className="h-5 w-5 text-[var(--accent)]" />;
}

export function SkillsSection({ categories }: { categories: SkillCategoryDTO[] }) {
  const { locale, t, reducedMotion } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleSkills = useMemo(() => {
    const filtered =
      selectedCategory === "all"
        ? categories
        : categories.filter((c) => c.slug === selectedCategory);

    return filtered.flatMap((cat) =>
      cat.skills.map((skill) => ({
        ...skill,
        categoryName: locale === "id" ? cat.nameId : cat.nameEn,
      }))
    );
  }, [categories, selectedCategory, locale]);

  return (
    <section id="skills" className="relative border-b border-[var(--border)] py-20 sm:py-28">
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
              {t.skills.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              {t.skills.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {t.skills.subtitle}
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer",
                selectedCategory === "all"
                  ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--text)]"
                  : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              )}
            >
              {t.skills.all}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={cn(
                  "rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer",
                  selectedCategory === cat.slug
                    ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--text)]"
                    : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                )}
              >
                {locale === "id" ? cat.nameId : cat.nameEn}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Interactive Technology Cards Grid */}
        <motion.div
          layout={!reducedMotion}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {visibleSkills.map((skill, idx) => (
            <motion.div
              key={skill.id}
              layout={!reducedMotion}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: reducedMotion ? 0 : Math.min(idx * 0.025, 0.25) }}
              className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)]/60"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] transition-colors group-hover:border-[var(--accent)]/50">
                      <SkillIcon iconKey={skill.iconKey} logoUrl={skill.logoUrl} name={skill.name} />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[var(--text)]">
                        {skill.name}
                      </h3>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        {skill.categoryName}
                      </p>
                    </div>
                  </div>
                  <Badge variant="muted" className="text-[10px]">
                    {locale === "id" ? skill.levelId : skill.levelEn}
                  </Badge>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                  {locale === "id" ? skill.descriptionId : skill.descriptionEn}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
