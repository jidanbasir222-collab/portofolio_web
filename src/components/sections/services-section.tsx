"use client";

import React from "react";
import {
  ArrowUpRight,
  Globe,
  Layers,
  Layout,
  Palette,
  Plug,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import type { ServiceDTO } from "@/lib/data";

function ServiceIcon({ iconKey }: { iconKey: string }) {
  const map: Record<string, React.ReactNode> = {
    globe: <Globe className="h-5 w-5 text-[var(--accent-secondary)]" />,
    layers: <Layers className="h-5 w-5 text-[var(--accent)]" />,
    smartphone: <Smartphone className="h-5 w-5 text-[var(--accent-secondary)]" />,
    sparkles: <Sparkles className="h-5 w-5 text-[var(--accent)]" />,
    palette: <Palette className="h-5 w-5 text-[var(--accent-secondary)]" />,
    layout: <Layout className="h-5 w-5 text-[var(--accent)]" />,
    plug: <Plug className="h-5 w-5 text-[var(--accent-secondary)]" />,
    wrench: <Wrench className="h-5 w-5 text-[var(--accent)]" />,
  };
  return map[iconKey] || <Layers className="h-5 w-5 text-[var(--accent)]" />;
}

export function ServicesSection({ services }: { services: ServiceDTO[] }) {
  const { locale, t } = useApp();

  if (!services || services.length === 0) return null;

  return (
    <section id="services" className="portfolio-section portfolio-services relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              {t.services.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              {t.services.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {t.services.subtitle}
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex h-10 items-center gap-2 self-start rounded-lg bg-[var(--accent)] px-5 text-xs font-medium text-white transition-all hover:brightness-110"
          >
            <span>{t.services.ctaButton}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="service-list mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((svc) => {
            const title = locale === "id" ? svc.titleId : svc.titleEn;
            const description = locale === "id" ? svc.descriptionId : svc.descriptionEn;
            const deliverables = locale === "id" ? svc.deliverablesId : svc.deliverablesEn;

            return (
              <div
                key={svc.id}
                className="service-item group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors duration-200 hover:border-[var(--accent)]/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center text-[var(--accent-secondary)]">
                      <ServiceIcon iconKey={svc.iconKey} />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-[var(--text)]">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {description}
                  </p>
                </div>

                {deliverables.length > 0 && (
                  <ul className="mt-5 space-y-1.5 border-t border-[var(--border)] pt-4 font-mono text-[11px] text-[var(--text-muted)]">
                    {deliverables.map((d, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-[var(--accent-secondary)] shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
