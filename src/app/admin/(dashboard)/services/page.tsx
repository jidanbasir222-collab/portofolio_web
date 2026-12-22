"use client";

import React, { useEffect, useState } from "react";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { slugify } from "@/lib/utils";

interface ServiceItem {
  id: string;
  slug: string;
  titleEn: string;
  titleId: string;
  descriptionEn: string;
  descriptionId: string;
  deliverablesEn: string[];
  deliverablesId: string[];
  iconKey: string;
  sortOrder: number;
  isVisible: boolean;
}

const emptyService = {
  id: "",
  slug: "",
  titleEn: "",
  titleId: "",
  descriptionEn: "",
  descriptionId: "",
  delivEnText: "",
  delivIdText: "",
  iconKey: "layers",
  sortOrder: 0,
  isVisible: true,
};

export default function AdminServicesPage() {
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyService);

  const load = async () => {
    const res = await fetch("/api/admin/services");
    const data = (await res.json()) as { items: ServiceItem[] };
    setItems(data.items || []);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/services")
      .then((r) => r.json())
      .then((data: { items?: ServiceItem[] }) => {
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
      slug: form.slug || slugify(form.titleEn),
      titleEn: form.titleEn,
      titleId: form.titleId,
      descriptionEn: form.descriptionEn,
      descriptionId: form.descriptionId,
      deliverablesEn: form.delivEnText.split("\n").map((s) => s.trim()).filter(Boolean),
      deliverablesId: form.delivIdText.split("\n").map((s) => s.trim()).filter(Boolean),
      iconKey: form.iconKey,
      sortOrder: Number(form.sortOrder) || 0,
      isVisible: form.isVisible,
    };
    const url = form.id ? `/api/admin/services/${form.id}` : "/api/admin/services";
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
          <h1 className="font-display text-2xl font-bold">Services</h1>
          <p className="text-sm text-[var(--text-muted)]">Manage offered engineering and design services.</p>
        </div>
        <Button
          onClick={() => {
            setForm(emptyService);
            setOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          <span>Add Service</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((svc) => (
          <div key={svc.id} className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 flex justify-between gap-4">
            <div>
              <h3 className="font-display text-base font-semibold">{svc.titleEn}</h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{svc.descriptionEn}</p>
            </div>
            <div className="flex items-start gap-1.5 shrink-0">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setForm({
                    id: svc.id,
                    slug: svc.slug,
                    titleEn: svc.titleEn,
                    titleId: svc.titleId,
                    descriptionEn: svc.descriptionEn,
                    descriptionId: svc.descriptionId,
                    delivEnText: svc.deliverablesEn.join("\n"),
                    delivIdText: svc.deliverablesId.join("\n"),
                    iconKey: svc.iconKey,
                    sortOrder: svc.sortOrder,
                    isVisible: svc.isVisible,
                  });
                  setOpen(true);
                }}
              >
                <Edit3 className="h-3.5 w-3.5" />
              </Button>
              <Button size="sm" variant="destructive" onClick={() => setDeleteId(svc.id)}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogTitle>{form.id ? "Edit Service" : "Add Service"}</DialogTitle>
          <form onSubmit={handleSave} className="mt-4 space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium">Title (EN)</label>
                <Input
                  value={form.titleEn}
                  onChange={(e) => setForm({ ...form, titleEn: e.target.value, slug: form.id ? form.slug : slugify(e.target.value) })}
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Title (ID)</label>
                <Input value={form.titleId} onChange={(e) => setForm({ ...form, titleId: e.target.value })} required />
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
                <label className="mb-1 block text-xs font-medium">Deliverables (EN, per line)</label>
                <Textarea rows={3} value={form.delivEnText} onChange={(e) => setForm({ ...form, delivEnText: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Deliverables (ID, per line)</label>
                <Textarea rows={3} value={form.delivIdText} onChange={(e) => setForm({ ...form, delivIdText: e.target.value })} />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Save Service</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(deleteId)} onOpenChange={(o) => !o && setDeleteId(null)}>
        <DialogContent className="max-w-sm">
          <DialogTitle>Delete Service?</DialogTitle>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button
              variant="destructive"
              onClick={async () => {
                if (!deleteId) return;
                await fetch(`/api/admin/services/${deleteId}`, { method: "DELETE" });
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
