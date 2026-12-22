"use client";

import React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Preloader } from "@/components/common/preloader";
import { CustomCursor } from "@/components/common/custom-cursor";
import { CommandPalette } from "@/components/common/command-palette";
import { PageViewTracker } from "@/components/analytics/pageview-tracker";
import { HeroSection } from "@/components/hero/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { TimelineSection } from "@/components/sections/timeline-section";
import { CertificatesSection } from "@/components/sections/certificates-section";
import { ServicesSection } from "@/components/sections/services-section";
import { GitHubSection } from "@/components/sections/github-section";
import { TerminalSection } from "@/components/sections/terminal-section";
import { ContactSection } from "@/components/sections/contact-section";
import type { PortfolioDataBundle } from "@/lib/data";
import type { GitHubPortfolioPayload } from "@/lib/github";

export function PortfolioShell({
  data,
  github,
}: {
  data: PortfolioDataBundle;
  github: GitHubPortfolioPayload;
}) {
  const { profile, settings, categories, projects, skillCategories, experiences, educations, certificates, services, socialLinks } =
    data;

  const isVisible = (key: string) => settings.sectionVisibility[key] !== false;

  const renderSection = (key: string) => {
    if (!isVisible(key)) return null;
    switch (key) {
      case "hero":
        return (
          <HeroSection
            key="hero"
            profile={profile}
            socialLinks={socialLinks}
            enable3D={settings.enable3D}
          />
        );
      case "about":
        return <AboutSection key="about" profile={profile} />;
      case "skills":
        return <SkillsSection key="skills" categories={skillCategories} />;
      case "projects":
        return <ProjectsSection key="projects" projects={projects} categories={categories} />;
      case "experience":
        return <TimelineSection key="experience" experiences={experiences} educations={educations} />;
      case "certificates":
        return <CertificatesSection key="certificates" certificates={certificates} />;
      case "services":
        return <ServicesSection key="services" services={services} />;
      case "github":
        return <GitHubSection key="github" data={github} />;
      case "terminal":
        return settings.enableTerminal ? (
          <TerminalSection
            key="terminal"
            profile={profile}
            projects={projects}
            skillCategories={skillCategories}
            experiences={experiences}
            socialLinks={socialLinks}
          />
        ) : null;
      case "contact":
        return <ContactSection key="contact" profile={profile} socialLinks={socialLinks} />;
      default:
        return null;
    }
  };

  return (
    <div className="portfolio-shell min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Preloader />
      <CustomCursor enabled={settings.enableCustomCursor} />
      <PageViewTracker />
      <Navbar cvUrl={profile.cvUrl} nickname={profile.nickname} />
      <CommandPalette profile={profile} projects={projects} socialLinks={socialLinks} />

      <main className="portfolio-main">{settings.sectionOrder.map((sectionKey) => renderSection(sectionKey))}</main>

      <Footer profile={profile} socialLinks={socialLinks} />
    </div>
  );
}
