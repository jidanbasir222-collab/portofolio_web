"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import type { ProfileDTO, SocialLinkDTO } from "@/lib/data";

export function Footer({
  profile,
  socialLinks,
}: {
  profile: ProfileDTO;
  socialLinks: SocialLinkDTO[];
}) {
  const { t } = useApp();

  return (
    <footer className="portfolio-footer border-t border-[var(--border)] bg-[var(--bg-elevated)] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <Link href="/" className="font-display text-lg font-bold text-[var(--text)]">
            {profile.fullName}
            <span className="text-[var(--accent)]">.</span>
          </Link>
          <p className="mt-1.5 text-xs text-[var(--text-muted)]">{t.footer.builtWith}</p>
          <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
            &copy; {new Date().getFullYear()} {profile.fullName}. {t.footer.rights}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {socialLinks.slice(0, 4).map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              {s.label}
            </a>
          ))}
          <a
            href="#home"
            aria-label={t.footer.backToTop}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--accent)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{t.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
