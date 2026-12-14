"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Edit3, Mail, Plus, Search, Trash2, X } from "lucide-react";
import { useAdminToast } from "./AdminToast";
import { FileUploadField } from "./FileUploadField";

export interface AdminFaculty {
  _id: string;
  name: string;
  designation:
    | "Head of Department"
    | "Professor"
    | "Associate Professor"
    | "Assistant Professor";
  stream: "Education" | "Liberal Arts" | "Sciences" | "Commerce";
  qualifications: string;
  specialization: string;
  email: string;
  imageUrl: string;
  order: number;
}

const STREAMS = [
  "All",
  "Education",
  "Liberal Arts",
  "Sciences",
  "Commerce",
] as const;

export function FacultyManager({
  initialItems,
}: {
  initialItems: AdminFaculty[];
}) {
  const router = useRouter();
  const { notify } = useAdminToast();
  const [items, setItems] = useState(initialItems);
  const [stream, setStream] = useState("All");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminFaculty | null>(null);

  const [form, setForm] = useState({
    name: "",
    designation: "Assistant Professor" as AdminFaculty["designation"],
    stream: "Education" as AdminFaculty["stream"],
    qualifications: "",
    specialization: "",
    email: "",
    imageUrl: "",
    order: 1,
  });

  const filtered = useMemo(() => {
    return items.filter((f) => {
      const matchStream = stream === "All" || f.stream === stream;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.specialization.toLowerCase().includes(q) ||
        f.qualifications.toLowerCase().includes(q);
      return matchStream && matchQ;
    });
  }, [items, stream, query]);

  function openCreate() {
    setEditingId(null);
    setForm({
      name: "",
      designation: "Assistant Professor",
      stream: "Education",
      qualifications: "",
      specialization: "",
      email: "",
      imageUrl: "",
      order: items.length + 1,
    });
    setModalOpen(true);
  }

  function openEdit(item: AdminFaculty) {
    setEditingId(item._id);
    setForm({
      name: item.name,
      designation: item.designation,
      stream: item.stream,
      qualifications: item.qualifications,
      specialization: item.specialization,
      email: item.email,
      imageUrl: item.imageUrl || "",
      order: item.order ?? 0,
    });
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId ? `/api/faculty/${editingId}` : "/api/faculty";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, order: Number(form.order) }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Failed to save faculty member", "error");
      } else {
        if (editingId) {
          setItems((prev) =>
            prev.map((i) => (i._id === editingId ? data.data : i))
          );
          notify("Faculty profile updated");
        } else {
          setItems((prev) => [...prev, data.data]);
          notify("Faculty member added");
        }
        setModalOpen(false);
        router.refresh();
      }
    } catch {
      notify("Network error while saving faculty", "error");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const res = await fetch(`/api/faculty/${deleteTarget._id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i._id !== deleteTarget._id));
      notify("Faculty profile deleted");
      setDeleteTarget(null);
      router.refresh();
    } else {
      notify("Failed to delete faculty member", "error");
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-navy/10 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {STREAMS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStream(s)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                stream === s
                  ? "bg-[#0B1F3A] text-[#E5B94B]"
                  : "bg-[#F8FAFC] text-[#0B1F3A] border border-navy/15 hover:bg-navy-50"
              }`}
            >
              {s}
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
              placeholder="Search faculty..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-navy/15 text-xs sm:text-sm focus:border-[#C59B27] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#7A1C1C] hover:bg-[#581212] text-white text-xs sm:text-sm font-bold shrink-0"
          >
            <Plus className="w-4 h-4 text-[#E5B94B]" />
            <span>+ Add Faculty Member</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-navy/10 shadow-card overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[780px]">
          <thead>
            <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
              <th className="py-3.5 px-4">Order</th>
              <th className="py-3.5 px-4">Faculty Member</th>
              <th className="py-3.5 px-4">Stream</th>
              <th className="py-3.5 px-4">Qualifications</th>
              <th className="py-3.5 px-4">Email</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-slate-500">
                  No faculty profiles match your filter.
                </td>
              </tr>
            ) : (
              filtered.map((f) => (
                <tr key={f._id} className="hover:bg-navy-50/30">
                  <td className="py-3.5 px-4 font-mono text-xs font-bold text-slate-500">
                    #{f.order ?? 0}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center font-bold text-xs shrink-0">
                        {f.imageUrl ? (
                          <Image
                            src={f.imageUrl}
                            alt={f.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <span>{f.name.slice(0, 2).toUpperCase()}</span>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-[#0B1F3A]">{f.name}</p>
                        <p className="text-xs text-[#7A1C1C] font-semibold">
                          {f.designation}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-navy-50 text-[#0B1F3A] text-xs font-semibold">
                      {f.stream}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 max-w-xs">
                    <p className="font-medium text-[#0B1F3A]">
                      {f.qualifications}
                    </p>
                    <p className="truncate mt-0.5">{f.specialization}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs">
                    <a
                      href={`mailto:${f.email}`}
                      className="inline-flex items-center gap-1 text-[#0B1F3A] hover:text-[#7A1C1C]"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{f.email}</span>
                    </a>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(f)}
                        className="p-2 rounded-lg border border-navy/15 text-[#0B1F3A] hover:bg-navy-50"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(f)}
                        className="p-2 rounded-lg border border-maroon/20 text-[#7A1C1C] hover:bg-maroon-50"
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
                {editingId ? "Edit Faculty Profile" : "Add Faculty Member"}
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
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.order}
                    onChange={(e) =>
                      setForm({ ...form, order: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                    Designation *
                  </label>
                  <select
                    value={form.designation}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        designation: e.target.value as AdminFaculty["designation"],
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm bg-white"
                  >
                    <option value="Head of Department">Head of Department</option>
                    <option value="Professor">Professor</option>
                    <option value="Associate Professor">Associate Professor</option>
                    <option value="Assistant Professor">Assistant Professor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                    Stream *
                  </label>
                  <select
                    value={form.stream}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        stream: e.target.value as AdminFaculty["stream"],
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm bg-white"
                  >
                    <option value="Education">Education</option>
                    <option value="Liberal Arts">Liberal Arts</option>
                    <option value="Sciences">Sciences</option>
                    <option value="Commerce">Commerce</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                  Qualifications *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. M.Sc., M.Ed., UGC-NET, Ph.D."
                  value={form.qualifications}
                  onChange={(e) =>
                    setForm({ ...form, qualifications: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                  Specialization *
                </label>
                <input
                  type="text"
                  required
                  value={form.specialization}
                  onChange={(e) =>
                    setForm({ ...form, specialization: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                  Institutional Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm"
                />
              </div>

              <FileUploadField
                label="Portrait Image URL or Upload"
                value={form.imageUrl}
                onChange={(url) => setForm({ ...form, imageUrl: url })}
                accept="image/*"
                placeholder="https://... or upload portrait"
              />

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
                  {saving ? "Saving..." : editingId ? "Save Changes" : "Add Faculty"}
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
              Remove <strong>{deleteTarget.name}</strong> from the Faculty
              Directory?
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
