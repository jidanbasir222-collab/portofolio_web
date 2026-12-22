"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Mail, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface MsgItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  projectType: string;
  message: string;
  status: "UNREAD" | "READ" | "REPLIED" | "ARCHIVED";
  notes: string | null;
  createdAt: string;
}

export default function AdminMessagesPage() {
  const [items, setItems] = useState<MsgItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<MsgItem | null>(null);
  const [notes, setNotes] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const load = useCallback(async () => {
    const params = new URLSearchParams({
      status: statusFilter,
      q: query,
      page: String(page),
      pageSize: "12",
    });
    const res = await fetch(`/api/admin/messages?${params.toString()}`);
    const data = (await res.json()) as { items: MsgItem[]; total: number };
    setItems(data.items || []);
    setTotal(data.total || 0);
  }, [statusFilter, query, page]);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({
      status: statusFilter,
      q: query,
      page: String(page),
      pageSize: "12",
    });
    fetch(`/api/admin/messages?${params.toString()}`)
      .then((r) => r.json())
      .then((data: { items?: MsgItem[]; total?: number }) => {
        if (active) {
          setItems(data.items || []);
          setTotal(data.total || 0);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [statusFilter, query, page]);

  const updateStatus = async (id: string, status: MsgItem["status"], nextNotes?: string) => {
    await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, ...(typeof nextNotes === "string" ? { notes: nextNotes } : {}) }),
    });
    await load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Messages Inbox</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Review contact inquiries submitted from your public portfolio.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="absolute left-3 top-3 h-4 w-4 text-[var(--text-muted)]" />
          <Input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search sender, email, subject..."
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["ALL", "UNREAD", "READ", "REPLIED", "ARCHIVED"].map((st) => (
            <Button
              key={st}
              size="sm"
              variant={statusFilter === st ? "default" : "secondary"}
              onClick={() => {
                setStatusFilter(st);
                setPage(1);
              }}
            >
              {st}
            </Button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-[var(--border)] bg-[var(--bg-secondary)] font-mono uppercase text-[var(--text-muted)]">
            <tr>
              <th className="px-4 py-3">Sender</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-[var(--text-muted)]">
                  No messages found.
                </td>
              </tr>
            ) : (
              items.map((m) => (
                <tr key={m.id} className="hover:bg-[var(--bg-secondary)]/50">
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-sm text-[var(--text)]">{m.name}</div>
                    <div className="font-mono text-[11px] text-[var(--text-muted)]">{m.email}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => {
                        setActive(m);
                        setNotes(m.notes || "");
                        if (m.status === "UNREAD") {
                          updateStatus(m.id, "READ");
                        }
                      }}
                      className="text-left font-medium text-[var(--text)] hover:text-[var(--accent)] cursor-pointer"
                    >
                      {m.subject}
                    </button>
                  </td>
                  <td className="px-4 py-3.5 text-[var(--text-muted)]">{m.projectType}</td>
                  <td className="px-4 py-3.5">
                    <Badge variant={m.status === "UNREAD" ? "cyan" : m.status === "REPLIED" ? "success" : "muted"}>
                      {m.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          setActive(m);
                          setNotes(m.notes || "");
                        }}
                      >
                        <Mail className="h-3.5 w-3.5" />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => setDeleteId(m.id)}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {total > 12 && (
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>Total: {total} messages</span>
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
              Previous
            </Button>
            <Button size="sm" variant="secondary" disabled={page * 12 >= total} onClick={() => setPage((p) => p + 1)}>
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Message Detail Modal */}
      <Dialog open={Boolean(active)} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-2xl">
          {active && (
            <div className="space-y-4">
              <DialogTitle>{active.subject}</DialogTitle>
              <p className="font-mono text-xs text-[var(--accent-secondary)]">
                From: {active.name} &lt;{active.email}&gt; · {active.projectType}
              </p>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] p-4 text-sm whitespace-pre-wrap">
                {active.message}
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Internal Notes</label>
                <Textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <div className="flex gap-2">
                  {(["READ", "REPLIED", "ARCHIVED"] as const).map((st) => (
                    <Button
                      key={st}
                      size="sm"
                      variant={active.status === st ? "default" : "secondary"}
                      onClick={async () => {
                        await updateStatus(active.id, st, notes);
                        setActive({ ...active, status: st, notes });
                      }}
                    >
                      Mark {st}
                    </Button>
                  ))}
                </div>
                <a
                  href={`mailto:${active.email}?subject=${encodeURIComponent(`Re: ${active.subject}`)}`}
                  className="inline-flex h-8 items-center rounded-lg bg-[var(--accent)] px-3 text-xs font-medium text-white"
                >
                  Reply via Email
                </a>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(deleteId)} onOpenChange={(o) => !o && setDeleteId(null)}>
        <DialogContent className="max-w-sm">
          <DialogTitle>Delete Message?</DialogTitle>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button
              variant="destructive"
              onClick={async () => {
                if (!deleteId) return;
                await fetch(`/api/admin/messages/${deleteId}`, { method: "DELETE" });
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
