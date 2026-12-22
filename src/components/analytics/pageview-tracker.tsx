"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useApp } from "@/components/providers/app-providers";

export function PageViewTracker() {
  const pathname = usePathname();
  const { locale } = useApp();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    fetch("/api/analytics/pageview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: pathname,
        locale,
        referrer: typeof document !== "undefined" ? document.referrer : "",
      }),
    }).catch(() => {});
  }, [pathname, locale]);

  return null;
}
