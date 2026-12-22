"use client";

import React, { useEffect, useState } from "react";
import { Award, Edit3, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { MediaUploadField } from "@/components/admin/media-upload-field";

interface CertItem {
  id: string;
  titleEn: string;
  titleId: string;
  issuer: string;
  issueDate: string;
  credentialId: string | null;
  verificationUrl: string | null;
  imageUrl: string | null;
  descriptionEn: string | null;
  descriptionId: string | null;
  sortOrder: number;
  isVisible: boolean;
}

const emptyCert = {
  id: "",
  titleEn: "",
  titleId: "",
  issuer: "",
  issueDate: "",
  credentialId: "",
  verificationUrl: "",
  imageUrl: "",
  descriptionEn: "",
  descriptionId: "",
  sortOrder: 0,
  isVisible: true,
};

export default function AdminCertificatesPage() {
  const [items, setItems] = useState<CertItem[]>([]);
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyCert);

  const load = async () => {
    const res = await fetch("/api/admin/certificates");
    const data = (await res.json()) as { items: CertItem[] };
    setItems(data.items || []);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/certificates")
      .then((r) => r.json())
      .then((data: { items?: CertItem[] }) => {
        if (active) setItems(data.items || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = form.id ? `/api/admin/certificates/${form.id}` : "/api/admin/certificates";
    await fetch(url, {
      method: form.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        credentialId: form.credentialId || null,
        verificationUrl: form.verificationUrl || null,
        imageUrl: form.imageUrl || null,
        descriptionEn: form.descriptionEn || null,
        descriptionId: form.descriptionId || null,
        sortOrder: Number(form.sortOrder) || 0,
      }),
    });
    setOpen(false);
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Certificates</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Upload and manage certificates. When empty, the public certificates section hides automatically.
          </p>
        </div>
        <Button
          onClick={() => {
            setForm(emptyCert);
            setOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          <span>Add Certificate</span>
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border)] p-12 text-center">
          <Award className="mx-auto h-8 w-8 text-[var(--text-muted)]" />
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            No certificates added yet. Add a certificate to display the Certificates gallery on your portfolio.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <div key={c.id} className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 space-y-3">
              {c.imageUrl && (
                <img src={c.imageUrl} alt={c.titleEn} className="h-36 w-full rounded-lg object-cover border border-[var(--border)]" />
              )}
              <div>
                <p className="font-mono text-[11px] text-[var(--accent-secondary)]">{c.issuer}</p>
                <h3 className="font-display text-base font-semibold">{c.titleEn}</h3>
                <p className="text-xs text-[var(--text-muted)]">{c.issueDate}</p>
              </div>
              <div className="flex justify-end gap-1.5">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setForm({
                      id: c.id,
                      titleEn: c.titleEn,
                      titleId: c.titleId,
                      issuer: c.issuer,
                      issueDate: c.issueDate,
                      credentialId: c.credentialId || "",
                      verificationUrl: c.verificationUrl || "",
                      imageUrl: c.imageUrl || "",
                      descriptionEn: c.descriptionEn || "",
                      descriptionId: c.descriptionId || "",
                      sortOrder: c.sortOrder,
                      isVisible: c.isVisible,
                    });
                    setOpen(true);
                  }}
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </Button>
                <Button size="sm" variant="destructive" onClick={() => setDeleteId(c.id)}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogTitle>{form.id ? "Edit Certificate" : "Add Certificate"}</DialogTitle>
          <form onSubmit={handleSave} className="mt-4 space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium">Title (EN)</label>
                <Input value={form.titleEn} onChange={(e) => setForm({ ...form, titleEn: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Title (ID)</label>
                <Input value={form.titleId} onChange={(e) => setForm({ ...form, titleId: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Issuing Organization</label>
                <Input value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Issue Date</label>
                <Input value={form.issueDate} onChange={(e) => setForm({ ...form, issueDate: e.target.value })} placeholder="e.g. Oct 2025" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Credential ID</label>
                <Input value={form.credentialId} onChange={(e) => setForm({ ...form, credentialId: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Verification URL</label>
                <Input value={form.verificationUrl} onChange={(e) => setForm({ ...form, verificationUrl: e.target.value })} />
              </div>
            </div>

            <MediaUploadField
              label="Certificate Image"
              value={form.imageUrl}
              onChange={(url) => setForm({ ...form, imageUrl: url })}
              folder="certificates"
              kind="image"
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium">Description (EN)</label>
                <Textarea rows={2} value={form.descriptionEn} onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Description (ID)</label>
                <Textarea rows={2} value={form.descriptionId} onChange={(e) => setForm({ ...form, descriptionId: e.target.value })} />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Save Certificate</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(deleteId)} onOpenChange={(o) => !o && setDeleteId(null)}>
        <DialogContent className="max-w-sm">
          <DialogTitle>Delete Certificate?</DialogTitle>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button
              variant="destructive"
              onClick={async () => {
                if (!deleteId) return;
                await fetch(`/api/admin/certificates/${deleteId}`, { method: "DELETE" });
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
