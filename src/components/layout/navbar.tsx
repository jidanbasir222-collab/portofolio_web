"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  Command,
  Download,
  Globe,
  Menu,
  Monitor,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { cn } from "@/lib/utils";

interface NavbarProps {
  cvUrl: string | null;
  nickname?: string;
}

const SECTION_IDS = ["home", "about", "projects", "experience", "contact"] as const;

export function Navbar({ cvUrl, nickname = "Zidan" }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { locale, setLocale, t, theme, setTheme, resolvedTheme, setCommandOpen } = useApp();

  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
      setScrolled(scrollTop > 32);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [isHome]);

  const cycleTheme = () => {
    if (theme === "dark") setTheme("light");
    else if (theme === "light") setTheme("system");
    else setTheme("dark");
  };

  const navLinks = [
    { id: "home", label: t.nav.home, href: isHome ? "#home" : "/#home" },
    { id: "about", label: t.nav.about, href: isHome ? "#about" : "/#about" },
    { id: "projects", label: t.nav.projects, href: isHome ? "#projects" : "/#projects" },
    { id: "experience", label: t.nav.experience, href: isHome ? "#experience" : "/#experience" },
    { id: "contact", label: t.nav.contact, href: isHome ? "#contact" : "/#contact" },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      {/* Scroll progress indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={cn(
            "pointer-events-auto flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-all duration-300 sm:px-5",
            scrolled
              ? "border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 backdrop-blur-md shadow-lg shadow-black/20"
              : "border-[var(--border)] bg-[var(--bg-elevated)]/70 backdrop-blur-sm"
          )}
        >
          {/* Custom Personal Monogram */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] transition-colors group-hover:border-[var(--accent)]">
              <svg width="20" height="20" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <path
                  d="M6 27L14 9L22 27M8.5 21.5H19.5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 10H30L21 26H30"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="font-display text-sm font-semibold tracking-tight text-[var(--text)]">
              {nickname}
              <span className="text-[var(--accent)]">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((item) => {
              const isActive = isHome
                ? activeSection === item.id
                : item.id === "projects" && pathname.startsWith("/projects");
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors",
                      isActive
                        ? "text-[var(--text)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text)]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)]"
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Command Palette trigger */}
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open Command Palette"
              className="hidden items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:inline-flex cursor-pointer"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            {/* Language Switcher */}
            <button
              type="button"
              onClick={() => setLocale(locale === "en" ? "id" : "en")}
              aria-label="Switch Language"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
              <span>{locale.toUpperCase()}</span>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={cycleTheme}
              aria-label={`Theme: ${theme}`}
              title={`Theme: ${theme} (${resolvedTheme})`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text)] transition-colors hover:border-[var(--accent)] cursor-pointer"
            >
              {theme === "system" ? (
                <Monitor className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
              ) : resolvedTheme === "dark" ? (
                <Moon className="h-3.5 w-3.5 text-[var(--accent)]" />
              ) : (
                <Sun className="h-3.5 w-3.5 text-amber-500" />
              )}
            </button>

            {/* Download CV */}
            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="hidden items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white transition-all hover:brightness-110 md:inline-flex"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{t.nav.downloadCv}</span>
              </a>
            ) : (
              <Link
                href={isHome ? "#contact" : "/#contact"}
                className="hidden items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white transition-all hover:brightness-110 md:inline-flex"
              >
                <span>{t.nav.contact}</span>
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.close : t.nav.menu}
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text)] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mt-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 p-4 backdrop-blur-lg shadow-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={handleLinkClick}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-secondary)]"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">#{item.id}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center gap-2 border-t border-[var(--border)] pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCommandOpen(true);
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2 text-xs font-medium text-[var(--text)]"
              >
                <Command className="h-3.5 w-3.5" />
                <span>{t.nav.commandHint}</span>
              </button>
              {cvUrl && (
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-medium text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.nav.downloadCv}</span>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
}
