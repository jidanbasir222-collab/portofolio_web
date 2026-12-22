"use client";

import React, { useState } from "react";
import { Upload, Loader2, X } from "lucide-react";
import { Input } from "@/components/ui/input";

interface MediaUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  kind?: "image" | "pdf" | "any";
  placeholder?: string;
}

export function MediaUploadField({
  label,
  value,
  onChange,
  folder = "general",
  kind = "image",
  placeholder = "https://... or upload a file",
}: MediaUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);
      formData.append("kind", kind);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { media?: { url: string }; error?: string };
      if (!res.ok || !data.media) {
        setError(data.error || "Upload failed");
        return;
      }
      onChange(data.media.url);
    } catch {
      setError("Network error during upload");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-[var(--text)]">{label}</label>
      <div className="flex flex-wrap items-center gap-2">
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 min-w-[200px]"
        />
        <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]">
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
          <span>{uploading ? "Uploading..." : "Upload"}</span>
          <input
            type="file"
            accept={kind === "pdf" ? "application/pdf" : kind === "image" ? "image/*" : "image/*,application/pdf"}
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            title="Clear URL"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-rose-400 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      {error && <p className="text-xs text-rose-400">{error}</p>}
      {value && kind === "image" && (
        <div className="mt-2 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] max-w-xs">
          <img src={value} alt={label} className="max-h-32 w-full object-cover" />
        </div>
      )}
    </div>
  );
}
