"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useApp } from "@/components/providers/app-providers";

export function Preloader() {
  const { t, reducedMotion } = useApp();
  const [show, setShow] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    try {
      if (sessionStorage.getItem("azb_preloaded") === "1") return;
      sessionStorage.setItem("azb_preloaded", "1");
    } catch {
      return;
    }

    let rafId = 0;
    let current = 12;
    let documentReady = document.readyState === "complete";
    let finishTimeout: ReturnType<typeof setTimeout> | null = null;

    const onLoad = () => {
      documentReady = true;
    };
    window.addEventListener("load", onLoad, { once: true });

    const startRaf = requestAnimationFrame(() => {
      setShow(true);

      const tick = () => {
        const target = documentReady ? 100 : 88;
        current += (target - current) * 0.18;
        const rounded = Math.min(100, Math.round(current));
        setProgress(rounded);

        if (documentReady && rounded >= 99) {
          setProgress(100);
          setExiting(true);
          finishTimeout = setTimeout(() => setShow(false), 380);
          return;
        }
        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    });

    const safety = setTimeout(() => {
      setProgress(100);
      setExiting(true);
      finishTimeout = setTimeout(() => setShow(false), 350);
    }, 1600);

    return () => {
      cancelAnimationFrame(startRaf);
      cancelAnimationFrame(rafId);
      clearTimeout(safety);
      if (finishTimeout) clearTimeout(finishTimeout);
      window.removeEventListener("load", onLoad);
    };
  }, [reducedMotion]);

  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1, y: exiting ? -10 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg)] text-[var(--text)]"
      aria-live="polite"
    >
      <div className="flex w-52 flex-col gap-3">
        <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--text-muted)]">
          {progress < 100 ? t.preloader.initializing : t.preloader.ready}
        </p>
        <div className="h-px w-full overflow-hidden bg-[var(--border-strong)]">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
        </div>
      </div>
    </motion.div>
  );
}
