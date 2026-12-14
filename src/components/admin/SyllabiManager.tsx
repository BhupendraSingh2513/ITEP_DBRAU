"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Edit3, ExternalLink, Plus, Trash2, X } from "lucide-react";
import { useAdminToast } from "./AdminToast";
import { FileUploadField } from "./FileUploadField";

export interface AdminSyllabus {
  _id: string;
  programme: "B.A. B.Ed." | "B.Sc. B.Ed." | "B.Com. B.Ed.";
  semester: number;
  title: string;
  nepCategory: string;
  credits: number;
  pdfUrl: string;
}

const PROGRAMMES = ["All", "B.A. B.Ed.", "B.Sc. B.Ed.", "B.Com. B.Ed."] as const;
const NEP_CATEGORIES = [
  "Foundations of Education",
  "Disciplinary Major",
  "Stage Pedagogy",
  "AEC",
  "VAC / IKS",
  "Internship",
];

export function SyllabiManager({
  initialItems,
}: {
  initialItems: AdminSyllabus[];
}) {
  const router = useRouter();
  const { notify } = useAdminToast();
  const [items, setItems] = useState(initialItems);
  const [programme, setProgramme] = useState("All");
  const [semester, setSemester] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminSyllabus | null>(null);

  const [form, setForm] = useState({
    programme: "B.A. B.Ed." as AdminSyllabus["programme"],
    semester: 1,
    title: "",
    nepCategory: "Foundations of Education",
    credits: 4,
    pdfUrl: "",
  });

  const filtered = useMemo(() => {
    return items.filter((s) => {
      const matchProg = programme === "All" || s.programme === programme;
      const matchSem = semester === "All" || s.semester === Number(semester);
      return matchProg && matchSem;
    });
  }, [items, programme, semester]);

  function openCreate() {
    setEditingId(null);
    setForm({
      programme: "B.A. B.Ed.",
      semester: 1,
      title: "",
      nepCategory: "Foundations of Education",
      credits: 4,
      pdfUrl: "",
    });
    setModalOpen(true);
  }

  function openEdit(item: AdminSyllabus) {
    setEditingId(item._id);
    setForm({
      programme: item.programme,
      semester: item.semester,
      title: item.title,
      nepCategory: item.nepCategory,
      credits: item.credits,
      pdfUrl: item.pdfUrl,
    });
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId ? `/api/syllabi/${editingId}` : "/api/syllabi";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          semester: Number(form.semester),
          credits: Number(form.credits),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Failed to save syllabus", "error");
      } else {
        if (editingId) {
          setItems((prev) =>
            prev.map((i) => (i._id === editingId ? data.data : i))
          );
          notify("Syllabus updated");
        } else {
          setItems((prev) => [data.data, ...prev]);
          notify("Syllabus PDF added");
        }
        setModalOpen(false);
        router.refresh();
      }
    } catch {
      notify("Network error while saving syllabus", "error");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const res = await fetch(`/api/syllabi/${deleteTarget._id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i._id !== deleteTarget._id));
      notify("Syllabus deleted");
      setDeleteTarget(null);
      router.refresh();
    } else {
      notify("Failed to delete syllabus", "error");
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-navy/10 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {PROGRAMMES.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setProgramme(p)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                programme === p
                  ? "bg-[#0B1F3A] text-[#E5B94B]"
                  : "bg-[#F8FAFC] text-[#0B1F3A] border border-navy/15 hover:bg-navy-50"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            aria-label="Filter by semester"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-navy/15 bg-white text-xs sm:text-sm font-semibold text-[#0B1F3A]"
          >
            <option value="All">All Semesters (1–8)</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
              <option key={s} value={s}>
                Semester {s}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#7A1C1C] hover:bg-[#581212] text-white text-xs sm:text-sm font-bold shrink-0"
          >
            <Plus className="w-4 h-4 text-[#E5B94B]" />
            <span>+ Add Syllabus PDF</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-navy/10 shadow-card overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[760px]">
          <thead>
            <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
              <th className="py-3.5 px-4">Programme</th>
              <th className="py-3.5 px-4">Semester</th>
              <th className="py-3.5 px-4">Course / Syllabus Title</th>
              <th className="py-3.5 px-4">NEP Category</th>
              <th className="py-3.5 px-4">Credits</th>
              <th className="py-3.5 px-4">PDF</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-10 text-center text-slate-500">
                  No syllabus entries match your filters.
                </td>
              </tr>
            ) : (
              filtered.map((s) => (
                <tr key={s._id} className="hover:bg-navy-50/30">
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0B1F3A] text-[#E5B94B] text-xs font-bold">
                      {s.programme}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-[#7A1C1C]">
                    Sem {s.semester}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-[#0B1F3A]">
                    {s.title}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600">
                    {s.nepCategory}
                  </td>
                  <td className="py-3.5 px-4 text-xs font-bold text-[#0B1F3A]">
                    {s.credits} Cr
                  </td>
                  <td className="py-3.5 px-4">
                    <a
                      href={s.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#7A1C1C] hover:underline"
                    >
                      <span>View</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(s)}
                        className="p-2 rounded-lg border border-navy/15 text-[#0B1F3A] hover:bg-navy-50"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(s)}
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/70 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-[#C59B27]/50 overflow-hidden">
            <div className="bg-[#0B1F3A] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#C59B27]">
              <h2 className="font-serif font-bold text-lg">
                {editingId ? "Edit Syllabus PDF" : "Add Syllabus PDF"}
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
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                    Programme *
                  </label>
                  <select
                    value={form.programme}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        programme: e.target.value as AdminSyllabus["programme"],
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-navy/15 text-sm bg-white"
                  >
                    <option value="B.A. B.Ed.">B.A. B.Ed.</option>
                    <option value="B.Sc. B.Ed.">B.Sc. B.Ed.</option>
                    <option value="B.Com. B.Ed.">B.Com. B.Ed.</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                    Semester (1–8) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={8}
                    required
                    value={form.semester}
                    onChange={(e) =>
                      setForm({ ...form, semester: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-navy/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                    Credits *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={24}
                    required
                    value={form.credits}
                    onChange={(e) =>
                      setForm({ ...form, credits: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-navy/15 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                  Course / Syllabus Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                  NEP Category *
                </label>
                <select
                  value={form.nepCategory}
                  onChange={(e) =>
                    setForm({ ...form, nepCategory: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm bg-white"
                >
                  {NEP_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <FileUploadField
                label="Syllabus PDF URL or Upload"
                value={form.pdfUrl}
                onChange={(url) => setForm({ ...form, pdfUrl: url })}
                accept="application/pdf"
                placeholder="/sample-docs/syllabus.pdf or upload PDF"
                required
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
                  {saving ? "Saving..." : editingId ? "Save Changes" : "Add Syllabus"}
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
              Delete syllabus <strong>{deleteTarget.title}</strong>?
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
