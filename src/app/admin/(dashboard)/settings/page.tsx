"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, CheckCircle2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { MediaUploadField } from "@/components/admin/media-upload-field";

interface SettingsState {
  siteTitleEn: string;
  siteTitleId: string;
  metaDescriptionEn: string;
  metaDescriptionId: string;
  ogImageUrl: string;
  canonicalUrl: string;
  keywordsEn: string;
  keywordsId: string;
  defaultTheme: "dark" | "light" | "system";
  defaultLocale: "en" | "id";
  sectionOrder: string[];
  sectionVisibility: Record<string, boolean>;
  enableTerminal: boolean;
  enable3D: boolean;
  enableCustomCursor: boolean;
}

interface SocialItem {
  platform: string;
  label: string;
  url: string;
  handle: string;
  iconKey: string;
  sortOrder: number;
  isVisible: boolean;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SettingsState | null>(null);
  const [socials, setSocials] = useState<SocialItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((data) => {
        if (data.settings) {
          setSettings({
            ...data.settings,
            ogImageUrl: data.settings.ogImageUrl || "",
            canonicalUrl: data.settings.canonicalUrl || "",
          });
        }
        setSocials(data.socialLinks || []);
      });
  }, []);

  const moveSection = (index: number, dir: -1 | 1) => {
    if (!settings) return;
    const next = [...settings.sectionOrder];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setSettings({ ...settings, sectionOrder: next });
  };

  const toggleVisibility = (key: string) => {
    if (!settings) return;
    setSettings({
      ...settings,
      sectionVisibility: {
        ...settings.sectionVisibility,
        [key]: settings.sectionVisibility[key] === false,
      },
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setSavedNotice("");

    await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        settings: {
          ...settings,
          ogImageUrl: settings.ogImageUrl || null,
          canonicalUrl: settings.canonicalUrl || null,
        },
        socialLinks: socials,
      }),
    });

    setSaving(false);
    setSavedNotice("Settings, SEO metadata, section layout, and social links updated.");
  };

  if (!settings) {
    return <p className="py-10 text-sm text-[var(--text-muted)]">Loading settings...</p>;
  }

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Settings, SEO &amp; Layout</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Configure SEO metadata, reorder or hide sections, toggle interactive features, and edit social links.
          </p>
        </div>
        <Button type="submit" disabled={saving}>
          <Save className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save Settings"}</span>
        </Button>
      </div>

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
          <CheckCircle2 className="h-4 w-4" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* SEO & Defaults */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-4">
        <h2 className="font-display text-base font-semibold">SEO Metadata &amp; Defaults</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium">Site Title (EN)</label>
            <Input value={settings.siteTitleEn} onChange={(e) => setSettings({ ...settings, siteTitleEn: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Site Title (ID)</label>
            <Input value={settings.siteTitleId} onChange={(e) => setSettings({ ...settings, siteTitleId: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Meta Description (EN)</label>
            <Textarea rows={2} value={settings.metaDescriptionEn} onChange={(e) => setSettings({ ...settings, metaDescriptionEn: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Meta Description (ID)</label>
            <Textarea rows={2} value={settings.metaDescriptionId} onChange={(e) => setSettings({ ...settings, metaDescriptionId: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Keywords (EN)</label>
            <Input value={settings.keywordsEn} onChange={(e) => setSettings({ ...settings, keywordsEn: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Keywords (ID)</label>
            <Input value={settings.keywordsId} onChange={(e) => setSettings({ ...settings, keywordsId: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Canonical URL</label>
            <Input value={settings.canonicalUrl} onChange={(e) => setSettings({ ...settings, canonicalUrl: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium">Default Theme</label>
              <select
                value={settings.defaultTheme}
                onChange={(e) => setSettings({ ...settings, defaultTheme: e.target.value as SettingsState["defaultTheme"] })}
                className="flex h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm"
              >
                <option value="dark">dark</option>
                <option value="light">light</option>
                <option value="system">system</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Default Locale</label>
              <select
                value={settings.defaultLocale}
                onChange={(e) => setSettings({ ...settings, defaultLocale: e.target.value as SettingsState["defaultLocale"] })}
                className="flex h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm"
              >
                <option value="en">en</option>
                <option value="id">id</option>
              </select>
            </div>
          </div>
        </div>

        <MediaUploadField
          label="Open Graph Share Image"
          value={settings.ogImageUrl}
          onChange={(url) => setSettings({ ...settings, ogImageUrl: url })}
          folder="seo"
          kind="image"
        />

        <div className="flex flex-wrap gap-6 pt-2 text-xs">
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={settings.enable3D} onChange={(e) => setSettings({ ...settings, enable3D: e.target.checked })} />
            <span>Enable 3D Hero Scene</span>
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={settings.enableTerminal} onChange={(e) => setSettings({ ...settings, enableTerminal: e.target.checked })} />
            <span>Enable Developer Terminal</span>
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={settings.enableCustomCursor} onChange={(e) => setSettings({ ...settings, enableCustomCursor: e.target.checked })} />
            <span>Enable Custom Desktop Cursor</span>
          </label>
        </div>
      </div>

      {/* Section Ordering & Visibility */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-4">
        <h2 className="font-display text-base font-semibold">Homepage Section Order &amp; Visibility</h2>
        <div className="space-y-2">
          {settings.sectionOrder.map((key, idx) => {
            const visible = settings.sectionVisibility[key] !== false;
            return (
              <div
                key={key}
                className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[var(--text-muted)]">#{idx + 1}</span>
                  <span className="font-mono text-sm uppercase">{key}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button type="button" size="sm" variant="secondary" onClick={() => toggleVisibility(key)}>
                    {visible ? "Visible" : "Hidden"}
                  </Button>
                  <Button type="button" size="icon" variant="ghost" onClick={() => moveSection(idx, -1)} disabled={idx === 0}>
                    <ArrowUp className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => moveSection(idx, 1)}
                    disabled={idx === settings.sectionOrder.length - 1}
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Social Links */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-4">
        <h2 className="font-display text-base font-semibold">Social &amp; Contact Links</h2>
        <div className="space-y-3">
          {socials.map((s, idx) => (
            <div key={s.platform} className="grid grid-cols-1 gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5 sm:grid-cols-4 items-center">
              <div className="font-mono text-xs uppercase text-[var(--accent-secondary)]">{s.platform}</div>
              <Input
                value={s.handle}
                onChange={(e) => {
                  const next = [...socials];
                  next[idx] = { ...next[idx], handle: e.target.value };
                  setSocials(next);
                }}
                placeholder="Handle / Display"
              />
              <Input
                value={s.url}
                onChange={(e) => {
                  const next = [...socials];
                  next[idx] = { ...next[idx], url: e.target.value };
                  setSocials(next);
                }}
                placeholder="https://..."
              />
              <label className="inline-flex items-center gap-2 text-xs justify-end">
                <input
                  type="checkbox"
                  checked={s.isVisible}
                  onChange={(e) => {
                    const next = [...socials];
                    next[idx] = { ...next[idx], isVisible: e.target.checked };
                    setSocials(next);
                  }}
                />
                <span>Visible</span>
              </label>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
