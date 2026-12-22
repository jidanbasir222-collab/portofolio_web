"use client";

import React, { useEffect, useState } from "react";
import { BarChart3, Eye, Globe, Mail, Monitor } from "lucide-react";

interface AnalyticsPayload {
  summary: {
    totalViews: number;
    views7d: number;
    unreadMessages: number;
    totalMessages: number;
    projectCount: number;
    skillCount: number;
    certificateCount: number;
  };
  dailyViews: { date: string; count: number }[];
  topPaths: { path: string; count: number }[];
  devices: { device: string; count: number }[];
  locales: { locale: string; count: number }[];
}

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AnalyticsPayload | null>(null);

  useEffect(() => {
    fetch("/api/admin/analytics")
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);

  if (!data) {
    return <p className="py-10 text-sm text-[var(--text-muted)]">Loading analytics...</p>;
  }

  const maxDaily = Math.max(1, ...data.dailyViews.map((d) => d.count));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold">Visitor Analytics</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Real-time page views recorded in MySQL with privacy-preserving hashed visitor counters.
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
          <Eye className="h-4 w-4 text-[var(--accent)]" />
          <p className="mt-3 font-display text-3xl font-bold">{data.summary.totalViews}</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Total Page Views</p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
          <BarChart3 className="h-4 w-4 text-[var(--accent-secondary)]" />
          <p className="mt-3 font-display text-3xl font-bold">{data.summary.views7d}</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Views (Last 7 Days)</p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
          <Mail className="h-4 w-4 text-[var(--accent)]" />
          <p className="mt-3 font-display text-3xl font-bold">{data.summary.unreadMessages}</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Unread Messages</p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
          <Globe className="h-4 w-4 text-[var(--accent-secondary)]" />
          <p className="mt-3 font-display text-3xl font-bold">{data.summary.totalMessages}</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Total Inquiries</p>
        </div>
      </div>

      {/* 14-Day Traffic Chart */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
        <h2 className="font-display text-base font-semibold">14-Day Page Views</h2>
        <div className="mt-6 flex h-44 items-end gap-2">
          {data.dailyViews.map((day) => (
            <div key={day.date} className="flex flex-1 flex-col items-center gap-2">
              <span className="font-mono text-[10px] text-[var(--text-muted)]">{day.count}</span>
              <div className="flex w-full flex-1 items-end">
                <div
                  className="w-full rounded-t bg-gradient-to-t from-[var(--accent)] to-[var(--accent-secondary)] transition-all"
                  style={{ height: `${Math.max(4, (day.count / maxDaily) * 100)}%` }}
                  title={`${day.date}: ${day.count}`}
                />
              </div>
              <span className="font-mono text-[9px] text-[var(--text-muted)]">
                {day.date.slice(5)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Breakdowns */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 lg:col-span-2">
          <h2 className="font-display text-base font-semibold">Top Routes (30 Days)</h2>
          {data.topPaths.length === 0 ? (
            <p className="mt-4 text-xs text-[var(--text-muted)]">No views recorded yet.</p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {data.topPaths.map((p) => (
                <li key={p.path} className="flex items-center justify-between text-xs border-b border-[var(--border)] pb-2 last:border-0">
                  <span className="font-mono text-[var(--text)]">{p.path}</span>
                  <span className="font-mono text-[var(--accent-secondary)]">{p.count}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-6">
          <div>
            <div className="flex items-center gap-2">
              <Monitor className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="font-display text-base font-semibold">Devices</h2>
            </div>
            <ul className="mt-3 space-y-2 text-xs">
              {data.devices.map((d) => (
                <li key={d.device} className="flex justify-between">
                  <span className="capitalize text-[var(--text-muted)]">{d.device}</span>
                  <span className="font-mono">{d.count}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[var(--border)] pt-4">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-[var(--accent-secondary)]" />
              <h2 className="font-display text-base font-semibold">Languages</h2>
            </div>
            <ul className="mt-3 space-y-2 text-xs">
              {data.locales.map((l) => (
                <li key={l.locale} className="flex justify-between">
                  <span className="uppercase text-[var(--text-muted)]">{l.locale}</span>
                  <span className="font-mono">{l.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
