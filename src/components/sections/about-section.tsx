"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, GraduationCap, Layers, MapPin, Sparkles, Target } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import type { ProfileDTO } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection({ profile }: { profile: ProfileDTO }) {
  const { locale, t, reducedMotion } = useApp();
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-about-reveal]", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      if (imageRef.current) {
        gsap.to(imageRef.current, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const bio = locale === "id" ? profile.bioId : profile.bioEn;
  const philosophy = locale === "id" ? profile.philosophyId : profile.philosophyEn;
  const focus = locale === "id" ? profile.focusId : profile.focusEn;
  const goals = locale === "id" ? profile.goalsId : profile.goalsEn;
  const educationSummary = locale === "id" ? profile.educationSummaryId : profile.educationSummaryEn;
  const strengths = locale === "id" ? profile.strengthsId : profile.strengthsEn;
  const interests = locale === "id" ? profile.interestsId : profile.interestsEn;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-about-reveal className="mb-12 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-secondary)]">
            {t.about.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl">
            {t.about.heading}
          </h2>
        </div>

        {/* Editorial + Bento Composition */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Portrait Card with subtle parallax */}
          <div
            data-about-reveal
            className="lg:col-span-4 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]"
          >
            <div ref={imageRef} className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--bg-elevated)]">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-between p-6">
                  <div className="flex w-full items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
                    <span>ID // AZB</span>
                    <span>{profile.nickname.toUpperCase()}</span>
                  </div>
                  <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)]">
                    <span className="font-display text-3xl font-bold tracking-tighter text-[var(--text)]">
                      AZ<span className="text-[var(--accent)]">.</span>
                    </span>
                  </div>
                  <p className="text-center font-mono text-[11px] text-[var(--text-muted)]">
                    {t.about.photoPlaceholder}
                  </p>
                </div>
              )}
            </div>
            <div className="border-t border-[var(--border)] p-5">
              <p className="font-display text-lg font-semibold text-[var(--text)]">{profile.fullName}</p>
              <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                {locale === "id" ? profile.titleId : profile.titleEn}
              </p>
              <div className="mt-4 flex flex-col gap-2 text-xs text-[var(--text-muted)]">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-secondary)] shrink-0" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
                  <span>{educationSummary}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial + Bento Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Bio Narrative */}
            <div
              data-about-reveal
              className="md:col-span-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8"
            >
              <div className="space-y-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                {bio.split("\n\n").map((para, idx) => (
                  <p key={idx} className={idx === 0 ? "text-[var(--text)] font-medium" : ""}>
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Philosophy */}
            <div
              data-about-reveal
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                <Compass className="h-4 w-4" />
                <span>{t.about.philosophyLabel}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text)]">{philosophy}</p>
            </div>

            {/* Current Focus */}
            <div
              data-about-reveal
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-secondary)]">
                <Layers className="h-4 w-4" />
                <span>{t.about.focusLabel}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{focus}</p>
            </div>

            {/* Career Goals */}
            <div
              data-about-reveal
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                <Target className="h-4 w-4" />
                <span>{t.about.goalsLabel}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{goals}</p>
            </div>

            {/* Strengths & Interests */}
            <div
              data-about-reveal
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-secondary)]">
                <Sparkles className="h-4 w-4" />
                <span>{t.about.strengthsLabel}</span>
              </div>
              <ul className="space-y-1.5 text-sm text-[var(--text)]">
                {strengths.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 rounded-full bg-[var(--accent-secondary)] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-[var(--border)] pt-4">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {t.about.interestsLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {interests.map((interest, i) => (
                    <span
                      key={i}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
