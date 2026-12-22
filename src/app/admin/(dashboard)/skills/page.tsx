"use client";

import React, { useEffect, useState } from "react";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { MediaUploadField } from "@/components/admin/media-upload-field";
import { slugify } from "@/lib/utils";

interface SkillItem {
  id: string;
  name: string;
  slug: string;
  iconKey: string;
  logoUrl: string | null;
  levelEn: string;
  levelId: string;
  descriptionEn: string;
  descriptionId: string;
  sortOrder: number;
  isVisible: boolean;
  categoryId: string;
}

interface SkillCategory {
  id: string;
  slug: string;
  nameEn: string;
  nameId: string;
  skills: SkillItem[];
}

export default function AdminSkillsPage() {
  const [categories, setCategories] = useState<SkillCategory[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({
    id: "",
    name: "",
    slug: "",
    iconKey: "code",
    logoUrl: "",
    levelEn: "Proficient",
    levelId: "Mahir",
    descriptionEn: "",
    descriptionId: "",
    sortOrder: 0,
    isVisible: true,
    categoryId: "",
  });

  const load = async () => {
    const res = await fetch("/api/admin/skills");
    const data = (await res.json()) as { categories: SkillCategory[] };
    setCategories(data.categories || []);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/skills")
      .then((r) => r.json())
      .then((data: { categories?: SkillCategory[] }) => {
        if (active) setCategories(data.categories || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const openCreate = () => {
    setForm({
      id: "",
      name: "",
      slug: "",
      iconKey: "code",
      logoUrl: "",
      levelEn: "Proficient",
      levelId: "Mahir",
      descriptionEn: "",
      descriptionId: "",
      sortOrder: 0,
      isVisible: true,
      categoryId: categories[0]?.id || "",
    });
    setModalOpen(true);
  };

  const openEdit = (sk: SkillItem) => {
    setForm({
      id: sk.id,
      name: sk.name,
      slug: sk.slug,
      iconKey: sk.iconKey,
      logoUrl: sk.logoUrl || "",
      levelEn: sk.levelEn,
      levelId: sk.levelId,
      descriptionEn: sk.descriptionEn,
      descriptionId: sk.descriptionId,
      sortOrder: sk.sortOrder,
      isVisible: sk.isVisible,
      categoryId: sk.categoryId,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = form.id ? `/api/admin/skills/${form.id}` : "/api/admin/skills";
    const method = form.id ? "PUT" : "POST";
    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        slug: form.slug || slugify(form.name),
        logoUrl: form.logoUrl || null,
        sortOrder: Number(form.sortOrder) || 0,
      }),
    });
    setModalOpen(false);
    await load();
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    await fetch(`/api/admin/skills/${deleteId}`, { method: "DELETE" });
    setDeleteId(null);
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Skills Manager</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Manage technologies, proficiency labels, logos, and bilingual descriptions.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          <span>Add Skill</span>
        </Button>
      </div>

      <div className="space-y-6">
        {categories.map((cat) => (
          <div key={cat.id} className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
            <h2 className="font-display text-base font-semibold mb-4">{cat.nameEn}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {cat.skills.map((sk) => (
                <div
                  key={sk.id}
                  className="flex items-start justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-[var(--text)]">{sk.name}</span>
                      <Badge variant="muted">{sk.levelEn}</Badge>
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-muted)] line-clamp-2">{sk.descriptionEn}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEdit(sk)}
                      className="rounded p-1 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteId(sk.id)}
                      className="rounded p-1 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent>
          <DialogTitle>{form.id ? `Edit ${form.name}` : "Add Skill"}</DialogTitle>
          <form onSubmit={handleSave} className="mt-4 space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium">Name</label>
                <Input
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value, slug: form.id ? form.slug : slugify(e.target.value) })
                  }
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Category</label>
                <select
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  className="flex h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nameEn}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Level (EN)</label>
                <Input value={form.levelEn} onChange={(e) => setForm({ ...form, levelEn: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Level (ID)</label>
                <Input value={form.levelId} onChange={(e) => setForm({ ...form, levelId: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Icon Key</label>
                <Input value={form.iconKey} onChange={(e) => setForm({ ...form, iconKey: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Sort Order</label>
                <Input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} />
              </div>
            </div>

            <MediaUploadField
              label="Optional Custom Logo"
              value={form.logoUrl}
              onChange={(url) => setForm({ ...form, logoUrl: url })}
              folder="skills"
              kind="image"
            />

            <div>
              <label className="mb-1 block text-xs font-medium">Description (EN)</label>
              <Textarea rows={2} value={form.descriptionEn} onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })} required />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Description (ID)</label>
              <Textarea rows={2} value={form.descriptionId} onChange={(e) => setForm({ ...form, descriptionId: e.target.value })} required />
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save Skill</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(deleteId)} onOpenChange={(o) => !o && setDeleteId(null)}>
        <DialogContent className="max-w-sm">
          <DialogTitle>Delete Skill?</DialogTitle>
          <p className="mt-2 text-sm text-[var(--text-muted)]">This action cannot be undone.</p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
