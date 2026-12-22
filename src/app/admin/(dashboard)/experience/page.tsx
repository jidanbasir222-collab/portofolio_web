"use client";

import React, { useEffect, useState } from "react";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { MediaUploadField } from "@/components/admin/media-upload-field";

interface ExpItem {
  id: string;
  roleEn: string;
  roleId: string;
  organization: string;
  location: string;
  type: "INTERNSHIP" | "PROJECT" | "CAREER_GOAL" | "FREELANCE" | "FULLTIME";
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  descriptionEn: string;
  descriptionId: string;
  responsibilitiesEn: string[];
  responsibilitiesId: string[];
  techStack: string[];
  imageUrl: string | null;
  sortOrder: number;
  isVisible: boolean;
}

const initialForm = {
  id: "",
  roleEn: "",
  roleId: "",
  organization: "",
  location: "",
  type: "INTERNSHIP" as ExpItem["type"],
  startDate: "",
  endDate: "",
  isCurrent: false,
  descriptionEn: "",
  descriptionId: "",
  respEnText: "",
  respIdText: "",
  techText: "",
  imageUrl: "",
  sortOrder: 0,
  isVisible: true,
};

export default function AdminExperiencePage() {
  const [items, setItems] = useState<ExpItem[]>([]);
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState(initialForm);

  const load = async () => {
    const res = await fetch("/api/admin/experience");
    const data = (await res.json()) as { items: ExpItem[] };
    setItems(data.items || []);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/experience")
      .then((r) => r.json())
      .then((data: { items?: ExpItem[] }) => {
        if (active) setItems(data.items || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const openCreate = () => {
    setForm(initialForm);
    setOpen(true);
  };

  const openEdit = (e: ExpItem) => {
    setForm({
      id: e.id,
      roleEn: e.roleEn,
      roleId: e.roleId,
      organization: e.organization,
      location: e.location,
      type: e.type,
      startDate: e.startDate,
      endDate: e.endDate,
      isCurrent: e.isCurrent,
      descriptionEn: e.descriptionEn,
      descriptionId: e.descriptionId,
      respEnText: e.responsibilitiesEn.join("\n"),
      respIdText: e.responsibilitiesId.join("\n"),
      techText: e.techStack.join(", "),
      imageUrl: e.imageUrl || "",
      sortOrder: e.sortOrder,
      isVisible: e.isVisible,
    });
    setOpen(true);
  };

  const handleSave = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const payload = {
      ...form,
      responsibilitiesEn: form.respEnText.split("\n").map((s) => s.trim()).filter(Boolean),
      responsibilitiesId: form.respIdText.split("\n").map((s) => s.trim()).filter(Boolean),
      techStack: form.techText.split(",").map((s) => s.trim()).filter(Boolean),
      imageUrl: form.imageUrl || null,
      sortOrder: Number(form.sortOrder) || 0,
    };

    const url = form.id ? `/api/admin/experience/${form.id}` : "/api/admin/experience";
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
          <h1 className="font-display text-2xl font-bold">Experience &amp; Milestones</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Manage internships, personal projects, and career milestones.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          <span>Add Experience</span>
        </Button>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
          >
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="accent">{item.type}</Badge>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {item.startDate} — {item.isCurrent ? "Present" : item.endDate}
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold">{item.roleEn}</h3>
              <p className="text-sm text-[var(--accent-secondary)]">{item.organization}</p>
              <p className="mt-2 text-xs text-[var(--text-muted)] max-w-2xl">{item.descriptionEn}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <Button size="sm" variant="secondary" onClick={() => openEdit(item)}>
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
          <DialogTitle>{form.id ? "Edit Experience" : "Add Experience"}</DialogTitle>
          <form onSubmit={handleSave} className="mt-4 space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium">Role (EN)</label>
                <Input value={form.roleEn} onChange={(e) => setForm({ ...form, roleEn: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Role (ID)</label>
                <Input value={form.roleId} onChange={(e) => setForm({ ...form, roleId: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Organization</label>
                <Input value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Type</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value as ExpItem["type"] })}
                  className="flex h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm"
                >
                  <option value="INTERNSHIP">INTERNSHIP</option>
                  <option value="PROJECT">PROJECT</option>
                  <option value="CAREER_GOAL">CAREER_GOAL</option>
                  <option value="FREELANCE">FREELANCE</option>
                  <option value="FULLTIME">FULLTIME</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Start Date</label>
                <Input value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">End Date</label>
                <Input value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Location</label>
                <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Sort Order</label>
                <Input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} />
              </div>
            </div>

            <div className="flex gap-6 text-xs">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" checked={form.isCurrent} onChange={(e) => setForm({ ...form, isCurrent: e.target.checked })} />
                <span>Current / Ongoing</span>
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
              folder="experience"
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
                <label className="mb-1 block text-xs font-medium">Responsibilities (EN, per line)</label>
                <Textarea rows={3} value={form.respEnText} onChange={(e) => setForm({ ...form, respEnText: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Responsibilities (ID, per line)</label>
                <Textarea rows={3} value={form.respIdText} onChange={(e) => setForm({ ...form, respIdText: e.target.value })} />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">Tech Stack (comma separated)</label>
              <Input value={form.techText} onChange={(e) => setForm({ ...form, techText: e.target.value })} />
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Save Experience</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(deleteId)} onOpenChange={(o) => !o && setDeleteId(null)}>
        <DialogContent className="max-w-sm">
          <DialogTitle>Delete Experience?</DialogTitle>
          <p className="mt-2 text-sm text-[var(--text-muted)]">This action cannot be undone.</p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button
              variant="destructive"
              onClick={async () => {
                if (!deleteId) return;
                await fetch(`/api/admin/experience/${deleteId}`, { method: "DELETE" });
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
