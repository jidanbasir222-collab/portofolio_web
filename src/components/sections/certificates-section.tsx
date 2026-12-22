"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Award, ExternalLink, Maximize2 } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { CertificateDTO } from "@/lib/data";

export function CertificatesSection({ certificates }: { certificates: CertificateDTO[] }) {
  const { locale, t, reducedMotion } = useApp();
  const [activeCert, setActiveCert] = useState<CertificateDTO | null>(null);

  if (!certificates || certificates.length === 0) {
    return null;
  }

  return (
    <section id="certificates" className="relative border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-secondary)]">
            {t.certificates.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            {t.certificates.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {t.certificates.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, idx) => {
            const title = locale === "id" ? cert.titleId : cert.titleEn;
            const desc = locale === "id" ? cert.descriptionId : cert.descriptionEn;
            return (
              <motion.article
                key={cert.id}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: reducedMotion ? 0 : idx * 0.05 }}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)]/60"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-secondary)] text-left cursor-pointer"
                  >
                    {cert.imageUrl ? (
                      <img
                        src={cert.imageUrl}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <Award className="h-10 w-10 text-[var(--accent)]" />
                      </div>
                    )}
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg)]/85 px-2 py-1 font-mono text-[10px] text-[var(--text)] backdrop-blur-sm">
                      <Maximize2 className="h-3 w-3" />
                      <span>{t.certificates.preview}</span>
                    </span>
                  </button>

                  <div className="p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-secondary)]">
                      {cert.issuer}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[var(--text)]">
                      {title}
                    </h3>
                    {desc && (
                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)] line-clamp-2">
                        {desc}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] px-5 py-3.5 font-mono text-[11px] text-[var(--text-muted)]">
                  <span>{cert.issueDate || t.certificates.issued}</span>
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                    >
                      <span>{t.certificates.verify}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Certificate Preview Dialog */}
      <Dialog open={Boolean(activeCert)} onOpenChange={(open) => !open && setActiveCert(null)}>
        <DialogContent className="max-w-4xl">
          {activeCert && (
            <div>
              <DialogTitle>
                {locale === "id" ? activeCert.titleId : activeCert.titleEn}
              </DialogTitle>
              <p className="mt-1 font-mono text-xs text-[var(--accent-secondary)]">
                {activeCert.issuer}
                {activeCert.issueDate ? ` · ${activeCert.issueDate}` : ""}
                {activeCert.credentialId ? ` · ID: ${activeCert.credentialId}` : ""}
              </p>
              {activeCert.imageUrl && (
                <div className="mt-4 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)]">
                  <img
                    src={activeCert.imageUrl}
                    alt={locale === "id" ? activeCert.titleId : activeCert.titleEn}
                    className="max-h-[65vh] w-full object-contain"
                  />
                </div>
              )}
              {activeCert.verificationUrl && (
                <div className="mt-4 flex justify-end">
                  <a
                    href={activeCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white"
                  >
                    <span>{t.certificates.verify}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
