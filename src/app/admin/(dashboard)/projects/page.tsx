"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Edit3, Plus, Search, Trash2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { MediaUploadField } from "@/components/admin/media-upload-field";
import { slugify } from "@/lib/utils";

interface Category {
  id: string;
  slug: string;
  nameEn: string;
  nameId: string;
}

interface ProjectImageItem {
  url: string;
  captionEn: string;
  captionId: string;
  sortOrder: number;
}

interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitleEn: string;
  subtitleId: string;
  shortDescEn: string;
  shortDescId: string;
  overviewEn: string;
  overviewId: string;
  backgroundEn: string;
  backgroundId: string;
  problemEn: string;
  problemId: string;
  objectivesEn: string;
  objectivesId: string;
  roleEn: string;
  roleId: string;
  processEn: string;
  processId: string;
  challengesEn: string;
  challengesId: string;
  solutionsEn: string;
  solutionsId: string;
  outcomesEn: string;
  outcomesId: string;
  featuresEn: string[];
  featuresId: string[];
  techStack: string[];
  status: "CONCEPT" | "IN_DEVELOPMENT" | "COMPLETED" | "ARCHIVED";
  featured: boolean;
  thumbnailUrl: string | null;
  githubUrl: string | null;
  liveUrl: string | null;
  year: string;
  sortOrder: number;
  isVisible: boolean;
  categoryId: string;
  category: Category;
  images: ProjectImageItem[];
}

const emptyForm = (defaultCatId: string) => ({
  id: "",
  slug: "",
  title: "",
  subtitleEn: "",
  subtitleId: "",
  shortDescEn: "",
  shortDescId: "",
  overviewEn: "",
  overviewId: "",
  backgroundEn: "",
  backgroundId: "",
  problemEn: "",
  problemId: "",
  objectivesEn: "",
  objectivesId: "",
  roleEn: "",
  roleId: "",
  processEn: "",
  processId: "",
  challengesEn: "",
  challengesId: "",
  solutionsEn: "",
  solutionsId: "",
  outcomesEn: "",
  outcomesId: "",
  featuresEnText: "",
  featuresIdText: "",
  techStackText: "",
  status: "IN_DEVELOPMENT" as ProjectItem["status"],
  featured: false,
  thumbnailUrl: "",
  githubUrl: "",
  liveUrl: "",
  year: "",
  sortOrder: 0,
  isVisible: true,
  categoryId: defaultCatId,
  images: [] as ProjectImageItem[],
});

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ProjectItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm(""));

  const loadData = async () => {
    const res = await fetch("/api/admin/projects");
    const data = (await res.json()) as { projects: ProjectItem[]; categories: Category[] };
    setProjects(data.projects || []);
    setCategories(data.categories || []);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/projects")
      .then((r) => r.json())
      .then((data: { projects?: ProjectItem[]; categories?: Category[] }) => {
        if (active) {
          setProjects(data.projects || []);
          setCategories(data.categories || []);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.category.nameEn.toLowerCase().includes(q)
    );
  }, [projects, query]);

  const openCreate = () => {
    setError("");
    setForm(emptyForm(categories[0]?.id || ""));
    setModalOpen(true);
  };

  const openEdit = (p: ProjectItem) => {
    setError("");
    setForm({
      id: p.id,
      slug: p.slug,
      title: p.title,
      subtitleEn: p.subtitleEn,
      subtitleId: p.subtitleId,
      shortDescEn: p.shortDescEn,
      shortDescId: p.shortDescId,
      overviewEn: p.overviewEn,
      overviewId: p.overviewId,
      backgroundEn: p.backgroundEn,
      backgroundId: p.backgroundId,
      problemEn: p.problemEn,
      problemId: p.problemId,
      objectivesEn: p.objectivesEn,
      objectivesId: p.objectivesId,
      roleEn: p.roleEn,
      roleId: p.roleId,
      processEn: p.processEn,
      processId: p.processId,
      challengesEn: p.challengesEn,
      challengesId: p.challengesId,
      solutionsEn: p.solutionsEn,
      solutionsId: p.solutionsId,
      outcomesEn: p.outcomesEn,
      outcomesId: p.outcomesId,
      featuresEnText: p.featuresEn.join("\n"),
      featuresIdText: p.featuresId.join("\n"),
      techStackText: p.techStack.join(", "),
      status: p.status,
      featured: p.featured,
      thumbnailUrl: p.thumbnailUrl || "",
      githubUrl: p.githubUrl || "",
      liveUrl: p.liveUrl || "",
      year: p.year,
      sortOrder: p.sortOrder,
      isVisible: p.isVisible,
      categoryId: p.categoryId,
      images: p.images || [],
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      slug: form.slug || slugify(form.title),
      title: form.title,
      subtitleEn: form.subtitleEn,
      subtitleId: form.subtitleId,
      shortDescEn: form.shortDescEn,
      shortDescId: form.shortDescId,
      overviewEn: form.overviewEn,
      overviewId: form.overviewId,
      backgroundEn: form.backgroundEn,
      backgroundId: form.backgroundId,
      problemEn: form.problemEn,
      problemId: form.problemId,
      objectivesEn: form.objectivesEn,
      objectivesId: form.objectivesId,
      roleEn: form.roleEn,
      roleId: form.roleId,
      processEn: form.processEn,
      processId: form.processId,
      challengesEn: form.challengesEn,
      challengesId: form.challengesId,
      solutionsEn: form.solutionsEn,
      solutionsId: form.solutionsId,
      outcomesEn: form.outcomesEn,
      outcomesId: form.outcomesId,
      featuresEn: form.featuresEnText.split("\n").map((s) => s.trim()).filter(Boolean),
      featuresId: form.featuresIdText.split("\n").map((s) => s.trim()).filter(Boolean),
      techStack: form.techStackText.split(",").map((s) => s.trim()).filter(Boolean),
      status: form.status,
      featured: form.featured,
      thumbnailUrl: form.thumbnailUrl || null,
      githubUrl: form.githubUrl || null,
      liveUrl: form.liveUrl || null,
      year: form.year,
      sortOrder: Number(form.sortOrder) || 0,
      isVisible: form.isVisible,
      categoryId: form.categoryId,
      images: form.images.filter((img) => img.url.trim().length > 0),
    };

    try {
      const url = form.id ? `/api/admin/projects/${form.id}` : "/api/admin/projects";
      const method = form.id ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Failed to save project");
        setSaving(false);
        return;
      }
      setModalOpen(false);
      await loadData();
    } catch {
      setError("Network error while saving project");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await fetch(`/api/admin/projects/${deleteTarget.id}`, { method: "DELETE" });
    setDeleteTarget(null);
    await loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Projects Manager</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Create, edit, reorder, and manage case studies and screenshots.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          <span>New Project</span>
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-3 h-4 w-4 text-[var(--text-muted)]" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects..."
          className="pl-9"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-[var(--border)] bg-[var(--bg-secondary)] font-mono uppercase text-[var(--text-muted)]">
            <tr>
              <th className="px-4 py-3">Project</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Visible</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-[var(--bg-secondary)]/50">
                <td className="px-4 py-3.5">
                  <div className="font-medium text-sm text-[var(--text)]">{p.title}</div>
                  <div className="font-mono text-[11px] text-[var(--text-muted)]">/{p.slug}</div>
                </td>
                <td className="px-4 py-3.5 text-[var(--text-muted)]">{p.category.nameEn}</td>
                <td className="px-4 py-3.5">
                  <Badge variant={p.status === "COMPLETED" ? "success" : "accent"}>{p.status}</Badge>
                </td>
                <td className="px-4 py-3.5">{p.isVisible ? "Yes" : "Hidden"}</td>
                <td className="px-4 py-3.5 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <a
                      href={`/projects/${p.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text)]"
                      title="View Case Study"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => openEdit(p)}
                      className="rounded-md p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text)] cursor-pointer"
                      title="Edit"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(p)}
                      className="rounded-md p-1.5 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create / Edit Dialog */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-4xl">
          <DialogTitle>{form.id ? `Edit ${form.title}` : "Create Project"}</DialogTitle>
          <form onSubmit={handleSave} className="mt-4 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium">Project Title</label>
                <Input
                  value={form.title}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      title: e.target.value,
                      slug: form.id ? form.slug : slugify(e.target.value),
                    })
                  }
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Slug</label>
                <Input
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })}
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
                <label className="mb-1 block text-xs font-medium">Development Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as ProjectItem["status"] })}
                  className="flex h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm"
                >
                  <option value="CONCEPT">Concept</option>
                  <option value="IN_DEVELOPMENT">In Development</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Year / Timeline Label</label>
                <Input value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} placeholder="e.g. Ongoing, 2026" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Sort Order</label>
                <Input
                  type="number"
                  value={form.sortOrder}
                  onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">GitHub URL</label>
                <Input value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} placeholder="https://github.com/..." />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Live Demo URL</label>
                <Input value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} placeholder="https://..." />
              </div>
            </div>

            <div className="flex flex-wrap gap-6 text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                />
                <span>Featured Project</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isVisible}
                  onChange={(e) => setForm({ ...form, isVisible: e.target.checked })}
                />
                <span>Visible on Public Portfolio</span>
              </label>
            </div>

            <MediaUploadField
              label="Thumbnail Image"
              value={form.thumbnailUrl}
              onChange={(url) => setForm({ ...form, thumbnailUrl: url })}
              folder="projects"
              kind="image"
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium">Subtitle (EN)</label>
                <Input value={form.subtitleEn} onChange={(e) => setForm({ ...form, subtitleEn: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Subtitle (ID)</label>
                <Input value={form.subtitleId} onChange={(e) => setForm({ ...form, subtitleId: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Short Description (EN)</label>
                <Textarea rows={3} value={form.shortDescEn} onChange={(e) => setForm({ ...form, shortDescEn: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Short Description (ID)</label>
                <Textarea rows={3} value={form.shortDescId} onChange={(e) => setForm({ ...form, shortDescId: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Overview (EN)</label>
                <Textarea rows={3} value={form.overviewEn} onChange={(e) => setForm({ ...form, overviewEn: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Overview (ID)</label>
                <Textarea rows={3} value={form.overviewId} onChange={(e) => setForm({ ...form, overviewId: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Background (EN)</label>
                <Textarea rows={2} value={form.backgroundEn} onChange={(e) => setForm({ ...form, backgroundEn: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Background (ID)</label>
                <Textarea rows={2} value={form.backgroundId} onChange={(e) => setForm({ ...form, backgroundId: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Problem Statement (EN)</label>
                <Textarea rows={2} value={form.problemEn} onChange={(e) => setForm({ ...form, problemEn: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Problem Statement (ID)</label>
                <Textarea rows={2} value={form.problemId} onChange={(e) => setForm({ ...form, problemId: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Objectives (EN)</label>
                <Textarea rows={2} value={form.objectivesEn} onChange={(e) => setForm({ ...form, objectivesEn: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Objectives (ID)</label>
                <Textarea rows={2} value={form.objectivesId} onChange={(e) => setForm({ ...form, objectivesId: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Role (EN)</label>
                <Input value={form.roleEn} onChange={(e) => setForm({ ...form, roleEn: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Role (ID)</label>
                <Input value={form.roleId} onChange={(e) => setForm({ ...form, roleId: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Challenges (EN)</label>
                <Textarea rows={2} value={form.challengesEn} onChange={(e) => setForm({ ...form, challengesEn: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Challenges (ID)</label>
                <Textarea rows={2} value={form.challengesId} onChange={(e) => setForm({ ...form, challengesId: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Solutions (EN)</label>
                <Textarea rows={2} value={form.solutionsEn} onChange={(e) => setForm({ ...form, solutionsEn: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Solutions (ID)</label>
                <Textarea rows={2} value={form.solutionsId} onChange={(e) => setForm({ ...form, solutionsId: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Outcomes (EN)</label>
                <Textarea rows={2} value={form.outcomesEn} onChange={(e) => setForm({ ...form, outcomesEn: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Outcomes (ID)</label>
                <Textarea rows={2} value={form.outcomesId} onChange={(e) => setForm({ ...form, outcomesId: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Features (EN, one per line)</label>
                <Textarea rows={3} value={form.featuresEnText} onChange={(e) => setForm({ ...form, featuresEnText: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Features (ID, one per line)</label>
                <Textarea rows={3} value={form.featuresIdText} onChange={(e) => setForm({ ...form, featuresIdText: e.target.value })} />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">Tech Stack (comma separated)</label>
              <Input
                value={form.techStackText}
                onChange={(e) => setForm({ ...form, techStackText: e.target.value })}
                placeholder="Next.js, TypeScript, Prisma ORM, MySQL"
              />
            </div>

            {/* Screenshot Gallery Management */}
            <div className="space-y-3 rounded-lg border border-[var(--border)] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">Case Study Screenshots</span>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    setForm({
                      ...form,
                      images: [...form.images, { url: "", captionEn: "", captionId: "", sortOrder: form.images.length }],
                    })
                  }
                >
                  Add Screenshot
                </Button>
              </div>
              {form.images.map((img, i) => (
                <div key={i} className="space-y-2 border-t border-[var(--border)] pt-3">
                  <MediaUploadField
                    label={`Screenshot #${i + 1}`}
                    value={img.url}
                    onChange={(url) => {
                      const next = [...form.images];
                      next[i] = { ...next[i], url };
                      setForm({ ...form, images: next });
                    }}
                    folder="project-gallery"
                    kind="image"
                  />
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <Input
                      placeholder="Caption (EN)"
                      value={img.captionEn || ""}
                      onChange={(e) => {
                        const next = [...form.images];
                        next[i] = { ...next[i], captionEn: e.target.value };
                        setForm({ ...form, images: next });
                      }}
                    />
                    <Input
                      placeholder="Caption (ID)"
                      value={img.captionId || ""}
                      onChange={(e) => {
                        const next = [...form.images];
                        next[i] = { ...next[i], captionId: e.target.value };
                        setForm({ ...form, images: next });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {error && <p className="text-xs text-rose-400">{error}</p>}

            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Project"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={Boolean(deleteTarget)} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <DialogContent className="max-w-md">
          <DialogTitle>Delete Project?</DialogTitle>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Are you sure you want to permanently delete <strong>{deleteTarget?.title}</strong>?
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
