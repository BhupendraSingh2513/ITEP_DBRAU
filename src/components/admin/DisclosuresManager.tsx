"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Edit3, ExternalLink, Plus, Trash2, X } from "lucide-react";
import { useAdminToast } from "./AdminToast";
import { FileUploadField } from "./FileUploadField";

export interface AdminDisclosure {
  _id: string;
  title: string;
  category:
    | "NCTE Recognition"
    | "Faculty Affidavit"
    | "Land & Building"
    | "Financial Audit";
  referenceNo: string;
  issueDate: string;
  pdfUrl: string;
}

const CATEGORIES = [
  "All",
  "NCTE Recognition",
  "Faculty Affidavit",
  "Land & Building",
  "Financial Audit",
] as const;

export function DisclosuresManager({
  initialItems,
}: {
  initialItems: AdminDisclosure[];
}) {
  const router = useRouter();
  const { notify } = useAdminToast();
  const [items, setItems] = useState(initialItems);
  const [category, setCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminDisclosure | null>(
    null
  );

  const [form, setForm] = useState({
    title: "",
    category: "NCTE Recognition" as AdminDisclosure["category"],
    referenceNo: "",
    issueDate: new Date().toISOString().slice(0, 10),
    pdfUrl: "",
  });

  const filtered = useMemo(() => {
    if (category === "All") return items;
    return items.filter((d) => d.category === category);
  }, [items, category]);

  function openCreate() {
    setEditingId(null);
    setForm({
      title: "",
      category: "NCTE Recognition",
      referenceNo: "",
      issueDate: new Date().toISOString().slice(0, 10),
      pdfUrl: "",
    });
    setModalOpen(true);
  }

  function openEdit(item: AdminDisclosure) {
    setEditingId(item._id);
    setForm({
      title: item.title,
      category: item.category,
      referenceNo: item.referenceNo,
      issueDate: new Date(item.issueDate).toISOString().slice(0, 10),
      pdfUrl: item.pdfUrl,
    });
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId
        ? `/api/disclosures/${editingId}`
        : "/api/disclosures";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Failed to save disclosure", "error");
      } else {
        if (editingId) {
          setItems((prev) =>
            prev.map((i) => (i._id === editingId ? data.data : i))
          );
          notify("Disclosure updated");
        } else {
          setItems((prev) => [data.data, ...prev]);
          notify("Disclosure document uploaded");
        }
        setModalOpen(false);
        router.refresh();
      }
    } catch {
      notify("Network error while saving disclosure", "error");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const res = await fetch(`/api/disclosures/${deleteTarget._id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i._id !== deleteTarget._id));
      notify("Disclosure deleted");
      setDeleteTarget(null);
      router.refresh();
    } else {
      notify("Failed to delete disclosure", "error");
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
          <span>+ Upload Disclosure Document</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-navy/10 shadow-card overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[740px]">
          <thead>
            <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
              <th className="py-3.5 px-4">Reference No.</th>
              <th className="py-3.5 px-4">Document Title</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Issue Date</th>
              <th className="py-3.5 px-4">PDF</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-slate-500">
                  No disclosure documents found.
                </td>
              </tr>
            ) : (
              filtered.map((d) => (
                <tr key={d._id} className="hover:bg-navy-50/30">
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-600">
                    {d.referenceNo}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-[#0B1F3A]">
                    {d.title}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-gold-50 text-[#0B1F3A] border border-[#C59B27]/40 text-xs font-semibold">
                      {d.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                    {new Date(d.issueDate).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="py-3.5 px-4">
                    <a
                      href={d.pdfUrl}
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
                        onClick={() => openEdit(d)}
                        className="p-2 rounded-lg border border-navy/15 text-[#0B1F3A] hover:bg-navy-50"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(d)}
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
                {editingId ? "Edit Disclosure Document" : "Upload Disclosure Document"}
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
                  Document Title *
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
                        category: e.target.value as AdminDisclosure["category"],
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm bg-white"
                  >
                    <option value="NCTE Recognition">NCTE Recognition</option>
                    <option value="Faculty Affidavit">Faculty Affidavit</option>
                    <option value="Land & Building">Land & Building</option>
                    <option value="Financial Audit">Financial Audit</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                    Issue Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={form.issueDate}
                    onChange={(e) =>
                      setForm({ ...form, issueDate: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                  Reference / Order No. *
                </label>
                <input
                  type="text"
                  required
                  value={form.referenceNo}
                  onChange={(e) =>
                    setForm({ ...form, referenceNo: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-navy/15 text-sm"
                />
              </div>

              <FileUploadField
                label="Document PDF URL or Upload"
                value={form.pdfUrl}
                onChange={(url) => setForm({ ...form, pdfUrl: url })}
                accept="application/pdf"
                placeholder="/sample-docs/disclosure.pdf or upload PDF"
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
                  {saving ? "Saving..." : editingId ? "Save Changes" : "Upload Disclosure"}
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
              Delete disclosure <strong>{deleteTarget.title}</strong>?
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
