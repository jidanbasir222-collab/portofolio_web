import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "cyan" | "success" | "warning" | "muted";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps["variant"]>, string> = {
    default: "border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text)]",
    accent: "border-[var(--accent)]/35 bg-[var(--accent)]/12 text-[var(--accent)]",
    cyan: "border-[var(--accent-secondary)]/35 bg-[var(--accent-secondary)]/12 text-[var(--accent-secondary)]",
    success: "border-emerald-500/35 bg-emerald-500/12 text-emerald-400",
    warning: "border-amber-500/35 bg-amber-500/12 text-amber-400",
    muted: "border-[var(--border)] bg-transparent text-[var(--text-muted)]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-tight",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}
