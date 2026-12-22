"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Download,
  ExternalLink,
  FolderGit2,
  Globe,
  Monitor,
  Moon,
  Search,
  Sun,
  Terminal,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { ProfileDTO, ProjectDTO, SocialLinkDTO } from "@/lib/data";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  meta?: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

export function CommandPalette({
  profile,
  projects,
  socialLinks,
}: {
  profile: ProfileDTO;
  projects: ProjectDTO[];
  socialLinks: SocialLinkDTO[];
}) {
  const router = useRouter();
  const { locale, setLocale, setTheme, t, commandOpen, setCommandOpen } = useApp();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<CommandItem[]>(() => {
    const closeAnd = (fn: () => void) => () => {
      setCommandOpen(false);
      setQuery("");
      fn();
    };

    const navItems: CommandItem[] = [
      { id: "nav-home", group: t.commandPalette.groups.navigation, label: t.nav.home, icon: <ArrowRight className="h-4 w-4" />, onSelect: closeAnd(() => router.push("/#home")) },
      { id: "nav-about", group: t.commandPalette.groups.navigation, label: t.nav.about, icon: <ArrowRight className="h-4 w-4" />, onSelect: closeAnd(() => router.push("/#about")) },
      { id: "nav-projects", group: t.commandPalette.groups.navigation, label: t.nav.projects, icon: <ArrowRight className="h-4 w-4" />, onSelect: closeAnd(() => router.push("/#projects")) },
      { id: "nav-experience", group: t.commandPalette.groups.navigation, label: t.nav.experience, icon: <ArrowRight className="h-4 w-4" />, onSelect: closeAnd(() => router.push("/#experience")) },
      { id: "nav-terminal", group: t.commandPalette.groups.navigation, label: t.commandPalette.actions.openTerminal, icon: <Terminal className="h-4 w-4" />, onSelect: closeAnd(() => router.push("/#terminal")) },
      { id: "nav-contact", group: t.commandPalette.groups.navigation, label: t.commandPalette.actions.openContact, icon: <ArrowRight className="h-4 w-4" />, onSelect: closeAnd(() => router.push("/#contact")) },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: t.commandPalette.groups.projects,
      label: p.title,
      meta: locale === "id" ? p.category.nameId : p.category.nameEn,
      icon: <FolderGit2 className="h-4 w-4 text-[var(--accent)]" />,
      onSelect: closeAnd(() => router.push(`/projects/${p.slug}`)),
    }));

    const actionItems: CommandItem[] = [
      {
        id: "act-lang",
        group: t.commandPalette.groups.actions,
        label: t.commandPalette.actions.switchLanguage,
        icon: <Globe className="h-4 w-4 text-[var(--accent-secondary)]" />,
        onSelect: closeAnd(() => setLocale(locale === "en" ? "id" : "en")),
      },
      {
        id: "act-dark",
        group: t.commandPalette.groups.actions,
        label: t.commandPalette.actions.toggleThemeDark,
        icon: <Moon className="h-4 w-4 text-[var(--accent)]" />,
        onSelect: closeAnd(() => setTheme("dark")),
      },
      {
        id: "act-light",
        group: t.commandPalette.groups.actions,
        label: t.commandPalette.actions.toggleThemeLight,
        icon: <Sun className="h-4 w-4 text-amber-400" />,
        onSelect: closeAnd(() => setTheme("light")),
      },
      {
        id: "act-system",
        group: t.commandPalette.groups.actions,
        label: t.commandPalette.actions.toggleThemeSystem,
        icon: <Monitor className="h-4 w-4" />,
        onSelect: closeAnd(() => setTheme("system")),
      },
    ];

    if (profile.cvUrl) {
      actionItems.push({
        id: "act-cv",
        group: t.commandPalette.groups.actions,
        label: t.commandPalette.actions.downloadCv,
        icon: <Download className="h-4 w-4 text-[var(--accent-secondary)]" />,
        onSelect: closeAnd(() => window.open(profile.cvUrl!, "_blank", "noopener,noreferrer")),
      });
    }

    const socialItems: CommandItem[] = socialLinks.map((s) => ({
      id: `soc-${s.id}`,
      group: t.commandPalette.groups.social,
      label: s.label,
      meta: s.handle,
      icon: <ExternalLink className="h-4 w-4 text-[var(--text-muted)]" />,
      onSelect: closeAnd(() => window.open(s.url, "_blank", "noopener,noreferrer")),
    }));

    return [...navItems, ...projectItems, ...actionItems, ...socialItems];
  }, [projects, socialLinks, profile.cvUrl, locale, setLocale, setTheme, t, router, setCommandOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.meta && item.meta.toLowerCase().includes(q))
    );
  }, [items, query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].onSelect();
    }
  };

  return (
    <Dialog
      open={commandOpen}
      onOpenChange={(open) => {
        setCommandOpen(open);
        if (!open) {
          setQuery("");
          setActiveIndex(0);
        }
      }}
    >
      <DialogContent className="max-w-xl p-0 overflow-hidden" onKeyDown={handleKeyDown}>
        <DialogTitle className="sr-only">Command Palette</DialogTitle>
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--text-muted)] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={t.commandPalette.placeholder}
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none pr-6"
          />
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-[var(--text-muted)]">
              {t.commandPalette.empty}
            </p>
          ) : (
            <ul role="listbox" className="space-y-1">
              {filtered.map((item, idx) => (
                <li key={item.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={idx === activeIndex}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.onSelect}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors cursor-pointer",
                      idx === activeIndex
                        ? "bg-[var(--accent)]/15 text-[var(--text)]"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text)]"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span className="font-medium text-[var(--text)]">{item.label}</span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {item.meta || item.group}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
          <span>↑↓ Navigate · Enter Select</span>
          <span>ESC Close</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
