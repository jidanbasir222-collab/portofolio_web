"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Terminal as TerminalIcon } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import type { ExperienceDTO, ProfileDTO, ProjectDTO, SkillCategoryDTO, SocialLinkDTO } from "@/lib/data";

interface TerminalLine {
  id: string;
  type: "input" | "output" | "error";
  text: string;
}

const SUPPORTED_COMMANDS = [
  "help",
  "whoami",
  "about",
  "skills",
  "projects",
  "experience",
  "github",
  "contact",
  "resume",
  "clear",
] as const;

interface TerminalSectionProps {
  profile: ProfileDTO;
  projects: ProjectDTO[];
  skillCategories: SkillCategoryDTO[];
  experiences: ExperienceDTO[];
  socialLinks: SocialLinkDTO[];
}

export function TerminalSection({
  profile,
  projects,
  skillCategories,
  experiences,
  socialLinks,
}: TerminalSectionProps) {
  const { locale, t, reducedMotion } = useApp();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: "welcome", type: "output", text: t.terminal.welcome },
  ]);
  const [typingId, setTypingId] = useState<string | null>(null);
  const [typedText, setTypedText] = useState("");

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const idSeqRef = useRef(0);

  const nextId = (prefix: string) => {
    idSeqRef.current += 1;
    return `${prefix}-${idSeqRef.current}`;
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, typedText]);

  const animateOutput = (fullText: string) => {
    const id = nextId("out");
    setLines((prev) => [...prev, { id, type: "output", text: fullText }]);
    setTypingId(id);
    setTypedText("");

    let idx = 0;
    const step = Math.max(2, Math.ceil(fullText.length / 45));
    const timer = setInterval(() => {
      idx += step;
      if (idx >= fullText.length) {
        setTypedText(fullText);
        setTypingId(null);
        clearInterval(timer);
      } else {
        setTypedText(fullText.slice(0, idx));
      }
    }, 14);
  };

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev].slice(0, 30));
    setHistoryIdx(-1);

    setLines((prev) => [
      ...prev,
      { id: nextId("in"), type: "input", text: `zidan@portfolio:~$ ${rawCmd.trim()}` },
    ]);

    if (cmd === "clear") {
      setLines([{ id: "welcome-reset", type: "output", text: t.terminal.welcome }]);
      setTypingId(null);
      return;
    }

    let output = "";
    switch (cmd) {
      case "help":
        output = [
          "Available commands:",
          "  whoami      - Identity & role summary",
          "  about       - Biography, location & philosophy",
          "  skills      - Categorized technology stack",
          "  projects    - Portfolio projects & status",
          "  experience  - Education & internship milestones",
          "  github      - GitHub profile details",
          "  contact     - Direct contact channels",
          "  resume      - CV / resume availability",
          "  clear       - Clear terminal buffer",
        ].join("\n");
        break;
      case "whoami":
        output = `${profile.fullName} (${profile.nickname})\n${
          locale === "id" ? profile.titleId : profile.titleEn
        }\nLocation: ${profile.location}\nEducation: ${
          locale === "id" ? profile.educationSummaryId : profile.educationSummaryEn
        }`;
        break;
      case "about":
        output = `${locale === "id" ? profile.taglineId : profile.taglineEn}\n\n${
          locale === "id" ? profile.shortIntroId : profile.shortIntroEn
        }\n\nFocus: ${locale === "id" ? profile.focusId : profile.focusEn}`;
        break;
      case "skills":
        output = skillCategories
          .map(
            (cat) =>
              `[${locale === "id" ? cat.nameId : cat.nameEn}] ${cat.skills
                .map((s) => s.name)
                .join(", ")}`
          )
          .join("\n");
        break;
      case "projects":
        output = projects
          .map(
            (p, i) =>
              `${i + 1}. ${p.title} (${t.projects.statuses[p.status] || p.status}) -> /projects/${
                p.slug
              }`
          )
          .join("\n");
        break;
      case "experience":
        output = experiences
          .map(
            (e) =>
              `• ${locale === "id" ? e.roleId : e.roleEn} @ ${e.organization} [${e.startDate}${
                e.endDate ? ` - ${e.endDate}` : ""
              }]`
          )
          .join("\n");
        break;
      case "github": {
        const gh = socialLinks.find((s) => s.platform === "github");
        output = `GitHub Username: ${profile.githubUsername || "Not set"}\nURL: ${
          gh?.url || `https://github.com/${profile.githubUsername}`
        }`;
        break;
      }
      case "contact": {
        const links = socialLinks.map((s) => `  ${s.label}: ${s.url}`).join("\n");
        output = `Email: ${profile.email}\n${links}`;
        break;
      }
      case "resume":
        output = profile.cvUrl
          ? `Resume PDF available at: ${profile.cvUrl}`
          : locale === "id"
          ? "CV PDF belum diunggah. Gunakan bagian Kontak untuk meminta salinan terbaru."
          : "CV PDF has not been uploaded yet. Use the Contact section to request the latest copy.";
        break;
      default:
        setLines((prev) => [
          ...prev,
          {
            id: nextId("err"),
            type: "error",
            text: `Command not found: '${cmd}'. Type 'help' to see supported commands.`,
          },
        ]);
        return;
    }

    animateOutput(output);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(history.length - 1, historyIdx + 1);
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx] || "");
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx] || "");
      }
    }
  };

  return (
    <section id="terminal" className="relative border-b border-[var(--border)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            {t.terminal.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            {t.terminal.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {t.terminal.subtitle}
          </p>
        </motion.div>

        {/* Simulated Terminal Window */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
          onClick={() => inputRef.current?.focus()}
          className="mt-10 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#09090B] text-[#FAFAFA] shadow-2xl"
        >
          {/* Window Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#18181B] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#6366F1]" />
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA]">
                <TerminalIcon className="h-3.5 w-3.5 text-[#22D3EE]" />
                <span>zidan@portfolio:~</span>
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
              SAFE SHELL
            </span>
          </div>

          {/* Quick Command Chips */}
          <div className="flex flex-wrap gap-1.5 border-b border-white/10 bg-[#111114] px-4 py-2.5">
            {SUPPORTED_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  runCommand(cmd);
                }}
                className="rounded border border-white/10 bg-[#18181B] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-[#6366F1] hover:text-[#FAFAFA] cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Output Buffer */}
          <div
            ref={scrollRef}
            className="h-72 overflow-y-auto p-5 font-mono text-xs leading-relaxed sm:h-80 sm:text-sm"
          >
            {lines.map((line) => {
              const display = line.id === typingId ? typedText : line.text;
              return (
                <pre
                  key={line.id}
                  className={
                    line.type === "input"
                      ? "mt-3 text-[#22D3EE] whitespace-pre-wrap break-words"
                      : line.type === "error"
                      ? "mt-1.5 text-rose-400 whitespace-pre-wrap break-words"
                      : "mt-1.5 text-[#E4E4E7] whitespace-pre-wrap break-words"
                  }
                >
                  {display}
                </pre>
              );
            })}

            {/* Input Line */}
            <div className="mt-4 flex items-center gap-2">
              <label htmlFor="portfolio-terminal-input" className="text-[#6366F1] shrink-0">
                zidan@portfolio:~$
              </label>
              <input
                ref={inputRef}
                id="portfolio-terminal-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t.terminal.placeholder}
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent text-[#FAFAFA] placeholder:text-zinc-600 focus:outline-none"
              />
            </div>
          </div>
        </motion.div>

        <p className="mt-3 font-mono text-[11px] text-[var(--text-muted)]">{t.terminal.hint}</p>
      </div>
    </section>
  );
}
