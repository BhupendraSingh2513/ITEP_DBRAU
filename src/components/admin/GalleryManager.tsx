"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Edit3, Plus, Trash2, X } from "lucide-react";
import { useAdminToast } from "./AdminToast";
import { FileUploadField } from "./FileUploadField";

export interface AdminGalleryItem {
  _id: string;
  title: string;
  category: "Workshops" | "Micro-Teaching" | "School Visits" | "Cultural";
  date: string;
  imageUrl: string;
  caption: string;
}

const CATEGORIES = [
  "All",
  "Workshops",
  "Micro-Teaching",
  "School Visits",
  "Cultural",
] as const;

export function GalleryManager({
  initialItems,
}: {
  initialItems: AdminGalleryItem[];
}) {
  const router = useRouter();
  const { notify } = useAdminToast();
  const [items, setItems] = useState(initialItems);
  const [category, setCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminGalleryItem | null>(
    null
  );

  const [form, setForm] = useState({
    title: "",
    category: "Workshops" as AdminGalleryItem["category"],
    date: new Date().toISOString().slice(0, 10),
    imageUrl: "",
    caption: "",
  });

  const filtered = useMemo(() => {
    if (category === "All") return items;
    return items.filter((g) => g.category === category);
  }, [items, category]);

  function openCreate() {
    setEditingId(null);
    setForm({
      title: "",
      category: "Workshops",
      date: new Date().toISOString().slice(0, 10),
      imageUrl: "",
      caption: "",
    });
    setModalOpen(true);
  }

  function openEdit(item: AdminGalleryItem) {
    setEditingId(item._id);
    setForm({
      title: item.title,
      category: item.category,
      date: new Date(item.date).toISOString().slice(0, 10),
      imageUrl: item.imageUrl,
      caption: item.caption,
    });
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId ? `/api/gallery/${editingId}` : "/api/gallery";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Failed to save gallery photo", "error");
      } else {
        if (editingId) {
          setItems((prev) =>
            prev.map((i) => (i._id === editingId ? data.data : i))
          );
          notify("Gallery photo updated");
        } else {
          setItems((prev) => [data.data, ...prev]);
          notify("Gallery photo added");
        }
        setModalOpen(false);
        router.refresh();
      }
    } catch {
      notify("Network error while saving gallery photo", "error");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const res = await fetch(`/api/gallery/${deleteTarget._id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i._id !== deleteTarget._id));
      notify("Gallery photo removed");
      setDeleteTarget(null);
      router.refresh();
    } else {
      notify("Failed to delete photo", "error");
    }
  }

  return (
    <div className="space-y-6">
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

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#7A1C1C] hover:bg-[#581212] text-white text-xs sm:text-sm font-bold shrink-0"
        >
          <Plus className="w-4 h-4 text-[#E5B94B]" />
          <span>+ Add Gallery Photo</span>
        </button>
      </div>

      {/* Visual Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-navy/10 text-sm text-slate-500">
          No gallery items found for this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((g) => (
            <div
              key={g._id}
              className="bg-white rounded-2xl border border-navy/10 shadow-card overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 w-full bg-navy-50">
                  <Image
                    src={g.imageUrl}
                    alt={g.title}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#0B1F3A]/90 text-[#E5B94B] text-[10px] font-bold uppercase">
                    {g.category}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-[11px] text-slate-500">
                    {new Date(g.date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  <h3 className="font-serif font-bold text-sm text-[#0B1F3A] line-clamp-1">
                    {g.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {g.caption}
                  </p>
                </div>
              </div>

              <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(g)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-navy/15 text-xs font-semibold text-[#0B1F3A] hover:bg-white"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(g)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-maroon/20 text-xs font-semibold text-[#7A1C1C] hover:bg-maroon-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/70 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-[#C59B27]/50 overflow-hidden">
            <div className="bg-[#0B1F3A] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#C59B27]">
              <h2 className="font-serif font-bold text-lg">
                {editingId ? "Edit Gallery Photo" : "Add Gallery Photo"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                  Event Title *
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
                        category: e.target.value as AdminGalleryItem["category"],
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm bg-white"
                  >
                    <option value="Workshops">Workshops</option>
                    <option value="Micro-Teaching">Micro-Teaching</option>
                    <option value="School Visits">School Visits</option>
                    <option value="Cultural">Cultural</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                    Event Date *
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
                label="Photo Image URL or Upload"
                value={form.imageUrl}
                onChange={(url) => setForm({ ...form, imageUrl: url })}
                accept="image/*"
                placeholder="https://... or upload image"
                required
              />

              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                  Caption *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.caption}
                  onChange={(e) =>
                    setForm({ ...form, caption: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-navy/20 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-[#7A1C1C] text-white text-xs font-bold disabled:opacity-60"
                >
                  {saving ? "Saving..." : editingId ? "Save Changes" : "Add Photo"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/70 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-maroon/20 space-y-4">
            <h3 className="font-serif font-bold text-lg text-[#0B1F3A]">
              Confirm Deletion
            </h3>
            <p className="text-sm text-slate-600">
              Remove <strong>{deleteTarget.title}</strong> from Campus Gallery?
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
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
