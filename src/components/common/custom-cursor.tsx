"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/components/providers/app-providers";

export function CustomCursor({ enabled = true }: { enabled?: boolean }) {
  const { reducedMotion } = useApp();
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (!enabled || reducedMotion || typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    let raf = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      const el = e.target as HTMLElement | null;
      const interactive = el?.closest("a, button, input, textarea, select, [role='button']");
      setActive(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      setPos({ x: currentX, y: currentY });
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, reducedMotion]);

  if (!enabled || reducedMotion || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:block"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-150 ${
          active
            ? "h-9 w-9 border-[var(--accent-secondary)] bg-[var(--accent)]/12"
            : "h-5 w-5 border-[var(--accent)]/70 bg-transparent"
        }`}
      />
    </div>
  );
}
