"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { MediaUploadField } from "@/components/admin/media-upload-field";

interface ProfileForm {
  fullName: string;
  nickname: string;
  titleEn: string;
  titleId: string;
  taglineEn: string;
  taglineId: string;
  shortIntroEn: string;
  shortIntroId: string;
  bioEn: string;
  bioId: string;
  philosophyEn: string;
  philosophyId: string;
  focusEn: string;
  focusId: string;
  goalsEn: string;
  goalsId: string;
  strengthsEn: string;
  strengthsId: string;
  interestsEn: string;
  interestsId: string;
  location: string;
  educationSummaryEn: string;
  educationSummaryId: string;
  availabilityStatus: "AVAILABLE" | "OPEN_TO_OPPORTUNITIES" | "BUSY" | "UNAVAILABLE";
  availabilityTextEn: string;
  availabilityTextId: string;
  avatarUrl: string;
  cvUrl: string;
  githubUsername: string;
  email: string;
  phone: string;
  whatsapp: string;
}

export default function AdminProfilePage() {
  const [form, setForm] = useState<ProfileForm | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/admin/profile")
      .then((r) => r.json())
      .then((data) => {
        setForm({
          fullName: data.fullName || "",
          nickname: data.nickname || "",
          titleEn: data.titleEn || "",
          titleId: data.titleId || "",
          taglineEn: data.taglineEn || "",
          taglineId: data.taglineId || "",
          shortIntroEn: data.shortIntroEn || "",
          shortIntroId: data.shortIntroId || "",
          bioEn: data.bioEn || "",
          bioId: data.bioId || "",
          philosophyEn: data.philosophyEn || "",
          philosophyId: data.philosophyId || "",
          focusEn: data.focusEn || "",
          focusId: data.focusId || "",
          goalsEn: data.goalsEn || "",
          goalsId: data.goalsId || "",
          strengthsEn: Array.isArray(data.strengthsEn) ? data.strengthsEn.join("\n") : "",
          strengthsId: Array.isArray(data.strengthsId) ? data.strengthsId.join("\n") : "",
          interestsEn: Array.isArray(data.interestsEn) ? data.interestsEn.join("\n") : "",
          interestsId: Array.isArray(data.interestsId) ? data.interestsId.join("\n") : "",
          location: data.location || "",
          educationSummaryEn: data.educationSummaryEn || "",
          educationSummaryId: data.educationSummaryId || "",
          availabilityStatus: data.availabilityStatus || "AVAILABLE",
          availabilityTextEn: data.availabilityTextEn || "",
          availabilityTextId: data.availabilityTextId || "",
          avatarUrl: data.avatarUrl || "",
          cvUrl: data.cvUrl || "",
          githubUsername: data.githubUsername || "",
          email: data.email || "",
          phone: data.phone || "",
          whatsapp: data.whatsapp || "",
        });
      })
      .catch(() => setNotice({ type: "err", text: "Failed to load profile." }));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setNotice(null);

    const payload = {
      ...form,
      strengthsEn: form.strengthsEn.split("\n").map((s) => s.trim()).filter(Boolean),
      strengthsId: form.strengthsId.split("\n").map((s) => s.trim()).filter(Boolean),
      interestsEn: form.interestsEn.split("\n").map((s) => s.trim()).filter(Boolean),
      interestsId: form.interestsId.split("\n").map((s) => s.trim()).filter(Boolean),
      avatarUrl: form.avatarUrl || null,
      cvUrl: form.cvUrl || null,
      phone: form.phone || null,
      whatsapp: form.whatsapp || null,
    };

    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const d = (await res.json()) as { error?: string };
        setNotice({ type: "err", text: d.error || "Update failed" });
      } else {
        setNotice({ type: "ok", text: "Profile saved and published." });
      }
    } catch {
      setNotice({ type: "err", text: "Network error" });
    } finally {
      setSaving(false);
    }
  };

  if (!form) {
    return (
      <div className="flex items-center gap-2 py-12 text-sm text-[var(--text-muted)]">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>Loading profile...</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Profile &amp; CV</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Edit identity, availability, bilingual biography, profile photo, and CV PDF.
          </p>
        </div>
        <Button type="submit" disabled={saving}>
          <Save className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save Profile"}</span>
        </Button>
      </div>

      {notice && (
        <div
          className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-xs ${
            notice.type === "ok"
              ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
              : "border-rose-500/35 bg-rose-500/10 text-rose-300"
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{notice.text}</span>
        </div>
      )}

      {/* Identity & Assets */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-5">
        <h2 className="font-display text-base font-semibold">Identity &amp; Media Assets</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium">Full Name</label>
            <Input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Nickname</label>
            <Input value={form.nickname} onChange={(e) => setForm({ ...form, nickname: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Location</label>
            <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Email</label>
            <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">GitHub Username</label>
            <Input value={form.githubUsername} onChange={(e) => setForm({ ...form, githubUsername: e.target.value })} />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Availability Status</label>
            <select
              value={form.availabilityStatus}
              onChange={(e) =>
                setForm({
                  ...form,
                  availabilityStatus: e.target.value as ProfileForm["availabilityStatus"],
                })
              }
              className="flex h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--text)]"
            >
              <option value="AVAILABLE">AVAILABLE</option>
              <option value="OPEN_TO_OPPORTUNITIES">OPEN_TO_OPPORTUNITIES</option>
              <option value="BUSY">BUSY</option>
              <option value="UNAVAILABLE">UNAVAILABLE</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <MediaUploadField
            label="Profile Photograph"
            value={form.avatarUrl}
            onChange={(url) => setForm({ ...form, avatarUrl: url })}
            folder="profile"
            kind="image"
          />
          <MediaUploadField
            label="CV / Resume PDF"
            value={form.cvUrl}
            onChange={(url) => setForm({ ...form, cvUrl: url })}
            folder="cv"
            kind="pdf"
          />
        </div>
      </div>

      {/* Bilingual Content */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-5">
        <h2 className="font-display text-base font-semibold">Bilingual Copy (EN / ID)</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium">Title (EN)</label>
            <Input value={form.titleEn} onChange={(e) => setForm({ ...form, titleEn: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Title (ID)</label>
            <Input value={form.titleId} onChange={(e) => setForm({ ...form, titleId: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Availability Label (EN)</label>
            <Input value={form.availabilityTextEn} onChange={(e) => setForm({ ...form, availabilityTextEn: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Availability Label (ID)</label>
            <Input value={form.availabilityTextId} onChange={(e) => setForm({ ...form, availabilityTextId: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Branding Statement (EN)</label>
            <Textarea rows={2} value={form.taglineEn} onChange={(e) => setForm({ ...form, taglineEn: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Branding Statement (ID)</label>
            <Textarea rows={2} value={form.taglineId} onChange={(e) => setForm({ ...form, taglineId: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Short Intro (EN)</label>
            <Textarea rows={3} value={form.shortIntroEn} onChange={(e) => setForm({ ...form, shortIntroEn: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Short Intro (ID)</label>
            <Textarea rows={3} value={form.shortIntroId} onChange={(e) => setForm({ ...form, shortIntroId: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Full Biography (EN)</label>
            <Textarea rows={5} value={form.bioEn} onChange={(e) => setForm({ ...form, bioEn: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Full Biography (ID)</label>
            <Textarea rows={5} value={form.bioId} onChange={(e) => setForm({ ...form, bioId: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Philosophy (EN)</label>
            <Textarea rows={2} value={form.philosophyEn} onChange={(e) => setForm({ ...form, philosophyEn: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Philosophy (ID)</label>
            <Textarea rows={2} value={form.philosophyId} onChange={(e) => setForm({ ...form, philosophyId: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Current Focus (EN)</label>
            <Textarea rows={2} value={form.focusEn} onChange={(e) => setForm({ ...form, focusEn: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Current Focus (ID)</label>
            <Textarea rows={2} value={form.focusId} onChange={(e) => setForm({ ...form, focusId: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Career Goals (EN)</label>
            <Textarea rows={2} value={form.goalsEn} onChange={(e) => setForm({ ...form, goalsEn: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Career Goals (ID)</label>
            <Textarea rows={2} value={form.goalsId} onChange={(e) => setForm({ ...form, goalsId: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Strengths (EN, one per line)</label>
            <Textarea rows={4} value={form.strengthsEn} onChange={(e) => setForm({ ...form, strengthsEn: e.target.value })} />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Strengths (ID, one per line)</label>
            <Textarea rows={4} value={form.strengthsId} onChange={(e) => setForm({ ...form, strengthsId: e.target.value })} />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Interests (EN, one per line)</label>
            <Textarea rows={4} value={form.interestsEn} onChange={(e) => setForm({ ...form, interestsEn: e.target.value })} />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Interests (ID, one per line)</label>
            <Textarea rows={4} value={form.interestsId} onChange={(e) => setForm({ ...form, interestsId: e.target.value })} />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Education Summary (EN)</label>
            <Input value={form.educationSummaryEn} onChange={(e) => setForm({ ...form, educationSummaryEn: e.target.value })} />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Education Summary (ID)</label>
            <Input value={form.educationSummaryId} onChange={(e) => setForm({ ...form, educationSummaryId: e.target.value })} />
          </div>
        </div>
      </div>
    </form>
  );
}
