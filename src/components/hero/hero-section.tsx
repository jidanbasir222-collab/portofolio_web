"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/common/brand-icons";
import { useApp } from "@/components/providers/app-providers";
import { MagneticWrapper } from "@/components/common/magnetic-wrapper";
import type { ProfileDTO, SocialLinkDTO } from "@/lib/data";

const HeroCanvas = dynamic(
  () => import("@/components/hero/hero-canvas").then((mod) => mod.HeroCanvas),
  { ssr: false }
);

function StaticHeroFallback() {
  return (
    <div className="portfolio-hero__fallback" aria-hidden="true">
      <svg viewBox="0 0 360 360" fill="none">
        <path d="M71 89H263V270H103V122H289V233H139V158H237V198H177" stroke="var(--accent-secondary)" strokeWidth="1" />
        <path d="M71 89V270H263V89" stroke="var(--text-muted)" strokeWidth="1" />
        <path d="M103 122V233H289V122" stroke="var(--border-strong)" strokeWidth="1" />
        <path d="M139 158V198H237V158" stroke="var(--accent)" strokeWidth="1.5" />
        <circle cx="177" cy="198" r="4" fill="var(--accent)" />
      </svg>
    </div>
  );
}

interface HeroSectionProps {
  profile: ProfileDTO;
  socialLinks: SocialLinkDTO[];
  enable3D: boolean;
}

export function HeroSection({ profile, socialLinks, enable3D }: HeroSectionProps) {
  const { locale, t, resolvedTheme, reducedMotion } = useApp();
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      if (!enable3D || reducedMotion) {
        setCanRender3D(false);
        return;
      }

      const isSmallViewport = window.innerWidth < 768;
      const lowHardware = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 2;

      if (isSmallViewport || lowHardware) {
        setCanRender3D(false);
        return;
      }

      try {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
        setCanRender3D(Boolean(gl));
      } catch {
        setCanRender3D(false);
      }
    });

    return () => cancelAnimationFrame(raf);
  }, [enable3D, reducedMotion]);

  const githubLink = socialLinks.find((s) => s.platform === "github")?.url || (profile.githubUsername ? `https://github.com/${profile.githubUsername}` : null);
  const linkedinLink = socialLinks.find((s) => s.platform === "linkedin")?.url || null;

  const availabilityText = locale === "id" ? profile.availabilityTextId : profile.availabilityTextEn;
  const shortIntro = locale === "id" ? profile.shortIntroId : profile.shortIntroEn;

  const statusColor =
    profile.availabilityStatus === "AVAILABLE"
      ? "bg-emerald-400"
      : profile.availabilityStatus === "OPEN_TO_OPPORTUNITIES"
      ? "bg-[var(--accent-secondary)]"
      : profile.availabilityStatus === "BUSY"
      ? "bg-amber-400"
      : "bg-zinc-500";

  return (
    <section
      id="home"
      className="portfolio-section portfolio-hero relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Subtle architectural grid backdrop */}
      <div className="portfolio-hero__backdrop bg-editorial-grid pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent"
        aria-hidden="true"
      />

      <div className="portfolio-hero__layout relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Editorial Column */}
        <div className="portfolio-hero__intro flex flex-col items-start">
          {/* Availability Indicator */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="portfolio-hero__availability mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)]/90 px-3.5 py-1.5"
          >
            <span className={`portfolio-hero__availability-dot relative ${statusColor}`} />
            <span className="font-mono text-[11px] font-medium tracking-wide text-[var(--text-muted)]">
              {availabilityText}
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="portfolio-hero__greeting font-mono text-sm tracking-wide text-[var(--accent-secondary)] sm:text-base"
          >
            {t.hero.greeting} {profile.nickname}
          </motion.p>

          {/* Large Animated Typography */}
          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="portfolio-hero__title mt-3 font-display text-4xl font-bold leading-[1.03] tracking-tight text-[var(--text)] sm:text-5xl md:text-6xl xl:text-[4.25rem]"
          >
            <span className="block">{t.hero.rolePrimary}</span>
            <span className="mt-1 block text-[var(--text-muted)]">
              &amp; <span className="text-[var(--accent)]">{t.hero.roleSecondary}</span>
            </span>
          </motion.h1>

          {/* Personal Branding Statement */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="portfolio-hero__tagline mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[var(--text)] sm:text-xl"
          >
            {shortIntro}
          </motion.p>

          {/* CTA & Social Row */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="portfolio-hero__actions mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticWrapper>
              <a
                href="#projects"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-6 text-sm font-medium text-white transition-all hover:brightness-110"
              >
                <span>{t.hero.viewWork}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </MagneticWrapper>

            {profile.cvUrl ? (
              <MagneticWrapper>
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                >
                  <Download className="h-4 w-4 text-[var(--accent-secondary)]" />
                  <span>{t.hero.downloadCv}</span>
                </a>
              </MagneticWrapper>
            ) : (
              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
              >
                <span>{t.nav.contact}</span>
              </a>
            )}

            <div className="flex items-center gap-2 pl-1">
              {githubLink && (
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              )}
              {linkedinLink && (
                <a
                  href={linkedinLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right 3D / Fallback Visual Column */}
        <div className="portfolio-hero__visual">
          <span className="portfolio-hero__visual-label">{profile.location}</span>
          <div className="relative h-[280px] w-full sm:h-[340px] lg:h-[440px]">
            <StaticHeroFallback />
            {canRender3D && (
              <div className="portfolio-hero__canvas" aria-hidden="true">
                <HeroCanvas isDark={resolvedTheme === "dark"} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label={t.hero.scrollExplore}
        className="portfolio-hero__scroll absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] transition-colors hover:text-[var(--text)] sm:inline-flex"
      >
        <span>{t.hero.scrollExplore}</span>
        <ArrowDown className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
      </a>
    </section>
  );
}
