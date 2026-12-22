"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import Lenis from "lenis";
import { dictionaries, type Dictionary, type Locale } from "@/lib/i18n/dictionaries";

export type ThemePreference = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  theme: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemePreference) => void;
  reducedMotion: boolean;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const AppContext = createContext<AppContextValue | null>(null);

function resolveSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function AppProviders({
  children,
  initialLocale = "en",
  initialTheme = "dark",
  enableSmoothScroll = true,
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
  initialTheme?: ThemePreference;
  enableSmoothScroll?: boolean;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [theme, setThemeState] = useState<ThemePreference>(initialTheme);
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(
    initialTheme === "light" ? "light" : "dark"
  );
  const [reducedMotion, setReducedMotion] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  // Sync persisted client preferences on mount
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    queueMicrotask(() => {
      try {
        const savedLocale = localStorage.getItem("portfolio_locale");
        if (savedLocale === "en" || savedLocale === "id") {
          setLocaleState(savedLocale);
          document.documentElement.lang = savedLocale;
        }
        const savedTheme = localStorage.getItem("portfolio_theme");
        if (savedTheme === "dark" || savedTheme === "light" || savedTheme === "system") {
          setThemeState(savedTheme);
        }
      } catch {
        // Storage unavailable
      }
      setReducedMotion(motionQuery.matches);
    });

    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionQuery.addEventListener("change", onMotionChange);
    return () => motionQuery.removeEventListener("change", onMotionChange);
  }, []);

  // Apply theme class cleanly
  useEffect(() => {
    const apply = (pref: ThemePreference) => {
      const resolved = pref === "system" ? resolveSystemTheme() : pref;
      queueMicrotask(() => setResolvedTheme(resolved));
      const root = document.documentElement;
      root.classList.remove("dark", "light");
      root.classList.add(resolved);
    };

    apply(theme);

    if (theme === "system") {
      const mq = window.matchMedia("(prefers-color-scheme: light)");
      const listener = () => apply("system");
      mq.addEventListener("change", listener);
      return () => mq.removeEventListener("change", listener);
    }
  }, [theme]);

  // Lenis smooth scroll (disabled on reduced motion or admin routes)
  useEffect(() => {
    if (!enableSmoothScroll || reducedMotion) return;
    if (typeof window === "undefined") return;
    if (window.location.pathname.startsWith("/admin")) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [enableSmoothScroll, reducedMotion]);

  // Global Cmd/Ctrl + K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem("portfolio_locale", next);
      document.documentElement.lang = next;
    } catch {
      // ignore
    }
  }, []);

  const setTheme = useCallback((next: ThemePreference) => {
    setThemeState(next);
    try {
      localStorage.setItem("portfolio_theme", next);
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      setLocale,
      t: dictionaries[locale],
      theme,
      resolvedTheme,
      setTheme,
      reducedMotion,
      commandOpen,
      setCommandOpen,
    }),
    [locale, setLocale, theme, resolvedTheme, setTheme, reducedMotion, commandOpen]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProviders");
  }
  return ctx;
}
