"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, FileText, Plus, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface MediaItem {
  id: string;
  filename: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  folder: string;
  storageProvider: string;
  createdAt: string;
}

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [extUrl, setExtUrl] = useState("");
  const [extName, setExtName] = useState("");

  const load = async () => {
    const res = await fetch("/api/admin/media");
    const data = (await res.json()) as { items: MediaItem[] };
    setItems(data.items || []);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/media")
      .then((r) => r.json())
      .then((data: { items?: MediaItem[] }) => {
        if (active) setItems(data.items || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "library");
      formData.append("kind", "any");
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Upload failed");
      } else {
        await load();
      }
    } catch {
      setError("Network error during upload");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleRegisterExternal = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/media", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        filename: extName || "external-asset",
        url: extUrl,
        mimeType: extUrl.toLowerCase().endsWith(".pdf") ? "application/pdf" : "image/png",
        folder: "external",
      }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error || "Invalid URL");
      return;
    }
    setExtUrl("");
    setExtName("");
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Media Library</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Upload images and PDFs to persistent cloud storage (Vercel Blob / Cloudinary) or register external URLs.
          </p>
        </div>

        <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-xs font-medium text-white hover:brightness-110">
          <Upload className="h-4 w-4" />
          <span>{uploading ? "Uploading..." : "Upload File"}</span>
          <input type="file" accept="image/*,application/pdf" onChange={handleFileUpload} className="hidden" disabled={uploading} />
        </label>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
          {error}
        </div>
      )}

      {/* Register External Asset URL */}
      <form
        onSubmit={handleRegisterExternal}
        className="flex flex-wrap items-end gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
      >
        <div className="flex-1 min-w-[180px]">
          <label className="mb-1 block text-xs font-medium">Asset Label</label>
          <Input value={extName} onChange={(e) => setExtName(e.target.value)} placeholder="e.g. Project Cover" required />
        </div>
        <div className="flex-[2] min-w-[240px]">
          <label className="mb-1 block text-xs font-medium">External HTTPS URL</label>
          <Input value={extUrl} onChange={(e) => setExtUrl(e.target.value)} placeholder="https://..." required />
        </div>
        <Button type="submit" variant="secondary">
          <Plus className="h-4 w-4" />
          <span>Register URL</span>
        </Button>
      </form>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]">
            <div className="flex aspect-[16/10] items-center justify-center bg-[var(--bg-secondary)] overflow-hidden">
              {item.mimeType.startsWith("image/") ? (
                <img src={item.url} alt={item.filename} className="h-full w-full object-cover" />
              ) : (
                <FileText className="h-10 w-10 text-[var(--accent)]" />
              )}
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <p className="truncate text-xs font-semibold text-[var(--text)]">{item.filename}</p>
                <Badge variant="muted">{item.storageProvider}</Badge>
              </div>
              <div className="flex items-center justify-between gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    navigator.clipboard.writeText(item.url);
                    setCopiedId(item.id);
                    setTimeout(() => setCopiedId(null), 1500);
                  }}
                >
                  {copiedId === item.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedId === item.id ? "Copied" : "Copy URL"}</span>
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={async () => {
                    await fetch(`/api/admin/media/${item.id}`, { method: "DELETE" });
                    await load();
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
