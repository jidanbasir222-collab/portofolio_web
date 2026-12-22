"use client";

import React, { useRef } from "react";
import { useApp } from "@/components/providers/app-providers";
import { cn } from "@/lib/utils";

interface MagneticWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  strength?: number;
}

export function MagneticWrapper({
  children,
  className,
  strength = 0.25,
  ...props
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useApp();

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
  };

  const onMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0px, 0px, 0)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn("inline-block transition-transform duration-200 ease-out will-change-transform", className)}
      {...props}
    >
      {children}
    </div>
  );
}
