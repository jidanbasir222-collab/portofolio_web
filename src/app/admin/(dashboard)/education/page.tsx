"use client";

import React, { useEffect, useState } from "react";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { MediaUploadField } from "@/components/admin/media-upload-field";

interface EduItem {
  id: string;
  institution: string;
  degreeEn: string;
  degreeId: string;
  fieldEn: string;
  fieldId: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  descriptionEn: string;
  descriptionId: string;
  highlightsEn: string[];
  highlightsId: string[];
  imageUrl: string | null;
  sortOrder: number;
  isVisible: boolean;
}

const emptyEdu = {
  id: "",
  institution: "",
  degreeEn: "",
  degreeId: "",
  fieldEn: "",
  fieldId: "",
  location: "",
  startDate: "",
  endDate: "",
  isCurrent: false,
  descriptionEn: "",
  descriptionId: "",
  highlightsEnText: "",
  highlightsIdText: "",
  imageUrl: "",
  sortOrder: 0,
  isVisible: true,
};

export default function AdminEducationPage() {
  const [items, setItems] = useState<EduItem[]>([]);
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyEdu);

  const load = async () => {
    const res = await fetch("/api/admin/education");
    const data = (await res.json()) as { items: EduItem[] };
    setItems(data.items || []);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/education")
      .then((r) => r.json())
      .then((data: { items?: EduItem[] }) => {
        if (active) setItems(data.items || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      highlightsEn: form.highlightsEnText.split("\n").map((s) => s.trim()).filter(Boolean),
      highlightsId: form.highlightsIdText.split("\n").map((s) => s.trim()).filter(Boolean),
      imageUrl: form.imageUrl || null,
      sortOrder: Number(form.sortOrder) || 0,
    };
    const url = form.id ? `/api/admin/education/${form.id}` : "/api/admin/education";
    await fetch(url, {
      method: form.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setOpen(false);
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Education</h1>
          <p className="text-sm text-[var(--text-muted)]">Manage schools, majors, dates, and highlights.</p>
        </div>
        <Button
          onClick={() => {
            setForm(emptyEdu);
            setOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          <span>Add Education</span>
        </Button>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
          >
            <div>
              <h3 className="font-display text-lg font-semibold">{item.institution}</h3>
              <p className="text-sm text-[var(--accent-secondary)]">
                {item.degreeEn} — {item.fieldEn}
              </p>
              <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                {item.startDate} — {item.isCurrent ? "Present" : item.endDate} · {item.location}
              </p>
              <p className="mt-2 text-xs text-[var(--text-muted)] max-w-2xl">{item.descriptionEn}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setForm({
                    id: item.id,
                    institution: item.institution,
                    degreeEn: item.degreeEn,
                    degreeId: item.degreeId,
                    fieldEn: item.fieldEn,
                    fieldId: item.fieldId,
                    location: item.location,
                    startDate: item.startDate,
                    endDate: item.endDate,
                    isCurrent: item.isCurrent,
                    descriptionEn: item.descriptionEn,
                    descriptionId: item.descriptionId,
                    highlightsEnText: item.highlightsEn.join("\n"),
                    highlightsIdText: item.highlightsId.join("\n"),
                    imageUrl: item.imageUrl || "",
                    sortOrder: item.sortOrder,
                    isVisible: item.isVisible,
                  });
                  setOpen(true);
                }}
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>Edit</span>
              </Button>
              <Button size="sm" variant="destructive" onClick={() => setDeleteId(item.id)}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl">
          <DialogTitle>{form.id ? "Edit Education" : "Add Education"}</DialogTitle>
          <form onSubmit={handleSave} className="mt-4 space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium">Institution</label>
                <Input value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Location</label>
                <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Degree (EN)</label>
                <Input value={form.degreeEn} onChange={(e) => setForm({ ...form, degreeEn: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Degree (ID)</label>
                <Input value={form.degreeId} onChange={(e) => setForm({ ...form, degreeId: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Field of Study (EN)</label>
                <Input value={form.fieldEn} onChange={(e) => setForm({ ...form, fieldEn: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Field of Study (ID)</label>
                <Input value={form.fieldId} onChange={(e) => setForm({ ...form, fieldId: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Start Date</label>
                <Input value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">End Date</label>
                <Input value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
              </div>
            </div>

            <div className="flex gap-6 text-xs">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" checked={form.isCurrent} onChange={(e) => setForm({ ...form, isCurrent: e.target.checked })} />
                <span>Currently Enrolled</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" checked={form.isVisible} onChange={(e) => setForm({ ...form, isVisible: e.target.checked })} />
                <span>Visible</span>
              </label>
            </div>

            <MediaUploadField
              label="Optional Image"
              value={form.imageUrl}
              onChange={(url) => setForm({ ...form, imageUrl: url })}
              folder="education"
              kind="image"
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium">Description (EN)</label>
                <Textarea rows={3} value={form.descriptionEn} onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Description (ID)</label>
                <Textarea rows={3} value={form.descriptionId} onChange={(e) => setForm({ ...form, descriptionId: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Highlights (EN, per line)</label>
                <Textarea rows={3} value={form.highlightsEnText} onChange={(e) => setForm({ ...form, highlightsEnText: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Highlights (ID, per line)</label>
                <Textarea rows={3} value={form.highlightsIdText} onChange={(e) => setForm({ ...form, highlightsIdText: e.target.value })} />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Save Education</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(deleteId)} onOpenChange={(o) => !o && setDeleteId(null)}>
        <DialogContent className="max-w-sm">
          <DialogTitle>Delete Education?</DialogTitle>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button
              variant="destructive"
              onClick={async () => {
                if (!deleteId) return;
                await fetch(`/api/admin/education/${deleteId}`, { method: "DELETE" });
                setDeleteId(null);
                await load();
              }}
            >
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
