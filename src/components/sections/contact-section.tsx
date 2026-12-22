"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/common/brand-icons";
import { useApp } from "@/components/providers/app-providers";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import type { ProfileDTO, SocialLinkDTO } from "@/lib/data";

function SocialIcon({ platform }: { platform: string }) {
  switch (platform.toLowerCase()) {
    case "github":
      return <GitHubIcon className="h-4 w-4" />;
    case "linkedin":
      return <LinkedInIcon className="h-4 w-4" />;
    case "instagram":
      return <InstagramIcon className="h-4 w-4" />;
    case "whatsapp":
      return <MessageCircle className="h-4 w-4" />;
    default:
      return <Mail className="h-4 w-4" />;
  }
}

export function ContactSection({
  profile,
  socialLinks,
}: {
  profile: ProfileDTO;
  socialLinks: SocialLinkDTO[];
}) {
  const { t, reducedMotion } = useApp();
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const formSchema = z.object({
    name: z.string().trim().min(2, t.contact.validation.nameMin).max(100),
    email: z.string().trim().email(t.contact.validation.emailInvalid).max(150),
    subject: z.string().trim().min(3, t.contact.validation.subjectMin).max(160),
    projectType: z.string().min(2),
    message: z.string().trim().min(10, t.contact.validation.messageMin).max(4000),
    website: z.string().optional(),
  });

  type ContactFormValues = z.infer<typeof formSchema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      projectType: t.contact.projectTypes[0] || "Full Stack Web Application",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState("idle");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setSubmitState("error");
        setErrorMessage(data.error || "Failed to send message.");
        return;
      }

      setSubmitState("success");
      reset();
    } catch {
      setSubmitState("error");
      setErrorMessage("Network error. Please try again.");
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Narrative + Direct Channels */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-secondary)]">
                {t.contact.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl">
                {t.contact.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                {t.contact.subtitle}
              </p>
            </div>

            <div className="mt-10">
              <p className="mb-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                {t.contact.directChannels}
              </p>
              <div className="space-y-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm transition-colors hover:border-[var(--accent)]"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[var(--accent-secondary)] shrink-0" />
                    <span className="font-medium text-[var(--text)] break-all">{profile.email}</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] shrink-0" />
                </a>

                {socialLinks
                  .filter((s) => s.platform !== "email" && s.url)
                  .map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm transition-colors hover:border-[var(--accent)]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[var(--accent)] shrink-0">
                          <SocialIcon platform={link.platform} />
                        </span>
                        <div className="min-w-0 truncate">
                          <span className="font-medium text-[var(--text)]">{link.label}</span>
                          {link.handle && (
                            <span className="ml-2 font-mono text-xs text-[var(--text-muted)]">
                              {link.handle}
                            </span>
                          )}
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] shrink-0" />
                    </a>
                  ))}
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 space-y-5"
            >
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                {...register("website")}
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-[var(--text)]">
                    {t.contact.nameLabel}
                  </label>
                  <Input
                    id="contact-name"
                    placeholder={t.contact.namePlaceholder}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-[var(--text)]">
                    {t.contact.emailLabel}
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder={t.contact.emailPlaceholder}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-[var(--text)]">
                    {t.contact.subjectLabel}
                  </label>
                  <Input
                    id="contact-subject"
                    placeholder={t.contact.subjectPlaceholder}
                    {...register("subject")}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-rose-400">{errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-project-type" className="mb-1.5 block text-xs font-medium text-[var(--text)]">
                    {t.contact.projectTypeLabel}
                  </label>
                  <select
                    id="contact-project-type"
                    {...register("projectType")}
                    className="flex h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2 text-sm text-[var(--text)] focus-visible:outline-none focus-visible:border-[var(--accent)]"
                  >
                    {t.contact.projectTypes.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-[var(--text)]">
                  {t.contact.messageLabel}
                </label>
                <Textarea
                  id="contact-message"
                  rows={5}
                  placeholder={t.contact.messagePlaceholder}
                  {...register("message")}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-400">{errors.message.message}</p>
                )}
              </div>

              {submitState === "success" && (
                <div className="flex items-start gap-2.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-xs text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p className="font-semibold">{t.contact.successTitle}</p>
                    <p className="mt-0.5 opacity-90">{t.contact.successBody}</p>
                  </div>
                </div>
              )}

              {submitState === "error" && (
                <div className="flex items-start gap-2.5 rounded-lg border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-300">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p className="font-semibold">{t.contact.errorTitle}</p>
                    <p className="mt-0.5 opacity-90">{errorMessage}</p>
                  </div>
                </div>
              )}

              <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
                <Send className="h-4 w-4" />
                <span>{isSubmitting ? t.contact.sending : t.contact.submit}</span>
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
