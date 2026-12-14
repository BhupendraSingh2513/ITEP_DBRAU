"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Edit3,
  ExternalLink,
  Pin,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useAdminToast } from "./AdminToast";
import { FileUploadField } from "./FileUploadField";

export interface AdminNotice {
  _id: string;
  title: string;
  category: "Admission" | "Scholarship" | "Exam & Timetable" | "General";
  date: string;
  isNew: boolean;
  isPinned: boolean;
  pdfUrl: string;
  description: string;
}

const CATEGORIES = [
  "All",
  "Admission",
  "Scholarship",
  "Exam & Timetable",
  "General",
] as const;

export function NoticesManager({
  initialItems,
}: {
  initialItems: AdminNotice[];
}) {
  const router = useRouter();
  const { notify } = useAdminToast();
  const [items, setItems] = useState(initialItems);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminNotice | null>(null);

  const [form, setForm] = useState({
    title: "",
    category: "Admission" as AdminNotice["category"],
    date: new Date().toISOString().slice(0, 10),
    pdfUrl: "",
    description: "",
    isPinned: false,
    isNew: true,
  });

  const filtered = useMemo(() => {
    return items.filter((n) => {
      const matchCat = category === "All" || n.category === category;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [items, category, query]);

  function openCreate() {
    setEditingId(null);
    setForm({
      title: "",
      category: "Admission",
      date: new Date().toISOString().slice(0, 10),
      pdfUrl: "",
      description: "",
      isPinned: false,
      isNew: true,
    });
    setModalOpen(true);
  }

  function openEdit(item: AdminNotice) {
    setEditingId(item._id);
    setForm({
      title: item.title,
      category: item.category,
      date: new Date(item.date).toISOString().slice(0, 10),
      pdfUrl: item.pdfUrl || "",
      description: item.description,
      isPinned: item.isPinned,
      isNew: item.isNew,
    });
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId ? `/api/notices/${editingId}` : "/api/notices";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Failed to save notice", "error");
      } else {
        if (editingId) {
          setItems((prev) =>
            prev.map((i) => (i._id === editingId ? data.data : i))
          );
          notify("Notice updated successfully");
        } else {
          setItems((prev) => [data.data, ...prev]);
          notify("Notice published successfully");
        }
        setModalOpen(false);
        router.refresh();
      }
    } catch {
      notify("Network error while saving notice", "error");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const res = await fetch(`/api/notices/${deleteTarget._id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i._id !== deleteTarget._id));
      notify("Notice deleted");
      setDeleteTarget(null);
      router.refresh();
    } else {
      notify("Failed to delete notice", "error");
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-navy/10 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                category === cat
                  ? "bg-[#0B1F3A] text-[#E5B94B]"
                  : "bg-[#F8FAFC] text-[#0B1F3A] border border-navy/15 hover:bg-navy-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notices..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-navy/15 text-xs sm:text-sm focus:border-[#C59B27] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#7A1C1C] hover:bg-[#581212] text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
          >
            <Plus className="w-4 h-4 text-[#E5B94B]" />
            <span>+ Publish New Notice</span>
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-2xl border border-navy/10 shadow-card overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[760px]">
          <thead>
            <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
              <th className="py-3.5 px-4">Title</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Date</th>
              <th className="py-3.5 px-4">Flags</th>
              <th className="py-3.5 px-4">PDF</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-slate-500">
                  No notices found. Publish a new circular to get started.
                </td>
              </tr>
            ) : (
              filtered.map((n) => (
                <tr key={n._id} className="hover:bg-navy-50/30">
                  <td className="py-3.5 px-4 font-semibold text-[#0B1F3A] max-w-md">
                    <p className="line-clamp-1">{n.title}</p>
                    <p className="text-xs text-slate-500 font-normal line-clamp-1 mt-0.5">
                      {n.description}
                    </p>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-navy-50 text-[#0B1F3A] text-xs font-semibold">
                      {n.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                    {new Date(n.date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5">
                      {n.isPinned && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-50 text-[#0B1F3A] border border-[#C59B27]/50 text-[10px] font-bold">
                          <Pin className="w-3 h-3 text-[#7A1C1C]" />
                          Pinned
                        </span>
                      )}
                      {n.isNew && (
                        <span className="px-2 py-0.5 rounded-full bg-[#7A1C1C] text-white text-[10px] font-bold">
                          NEW
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    {n.pdfUrl ? (
                      <a
                        href={n.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#7A1C1C] hover:underline"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(n)}
                        className="p-2 rounded-lg border border-navy/15 text-[#0B1F3A] hover:bg-navy-50"
                        title="Edit Notice"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(n)}
                        className="p-2 rounded-lg border border-maroon/20 text-[#7A1C1C] hover:bg-maroon-50"
                        title="Delete Notice"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/70 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-[#C59B27]/50 overflow-hidden">
            <div className="bg-[#0B1F3A] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#C59B27]">
              <h2 className="font-serif font-bold text-lg">
                {editingId ? "Edit Notice" : "Publish New Notice"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                  Notice Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target.value as AdminNotice["category"],
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm bg-white"
                  >
                    <option value="Admission">Admission</option>
                    <option value="Scholarship">Scholarship</option>
                    <option value="Exam & Timetable">Exam & Timetable</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                    Publish Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm"
                  />
                </div>
              </div>

              <FileUploadField
                label="Circular PDF URL or Local Upload"
                value={form.pdfUrl}
                onChange={(url) => setForm({ ...form, pdfUrl: url })}
                accept="application/pdf"
                placeholder="/sample-docs/circular.pdf or upload PDF"
              />

              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                  Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm"
                />
              </div>

              <div className="flex flex-wrap gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1F3A]">
                  <input
                    type="checkbox"
                    checked={form.isPinned}
                    onChange={(e) =>
                      setForm({ ...form, isPinned: e.target.checked })
                    }
                  />
                  <span>Pin to Home Page Highlights Ticker</span>
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1F3A]">
                  <input
                    type="checkbox"
                    checked={form.isNew}
                    onChange={(e) =>
                      setForm({ ...form, isNew: e.target.checked })
                    }
                  />
                  <span>Show NEW Pulse Badge</span>
                </label>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-navy/20 text-xs font-semibold text-[#0B1F3A]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-[#7A1C1C] hover:bg-[#581212] text-white text-xs font-bold disabled:opacity-60"
                >
                  {saving ? "Saving..." : editingId ? "Save Changes" : "Publish Notice"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/70 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-maroon/20 space-y-4">
            <h3 className="font-serif font-bold text-lg text-[#0B1F3A]">
              Confirm Notice Deletion
            </h3>
            <p className="text-sm text-slate-600">
              Are you sure you want to permanently remove{" "}
              <strong>{deleteTarget.title}</strong>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl border border-navy/20 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="px-4 py-2 rounded-xl bg-[#7A1C1C] text-white text-xs font-bold"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
