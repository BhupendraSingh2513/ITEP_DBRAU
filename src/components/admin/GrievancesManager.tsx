"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, MessageSquareWarning, Trash2 } from "lucide-react";
import { useAdminToast } from "./AdminToast";

export interface AdminGrievance {
  _id: string;
  ticketId: string;
  studentName: string;
  enrollmentOrRollNo: string;
  email: string;
  phone: string;
  category: string;
  message: string;
  status: "Pending" | "In Review" | "Resolved";
  adminRemarks: string;
  createdAt: string;
}

export interface AdminInquiry {
  _id: string;
  referenceNo: string;
  fullName: string;
  email: string;
  phone: string;
  applicantType: string;
  streamInterest: string;
  subject: string;
  message: string;
  status: "New" | "Replied";
  createdAt: string;
}

const GRIEVANCE_STATUSES = ["All", "Pending", "In Review", "Resolved"] as const;

export function GrievancesManager({
  initialGrievances,
  initialInquiries,
}: {
  initialGrievances: AdminGrievance[];
  initialInquiries: AdminInquiry[];
}) {
  const router = useRouter();
  const { notify } = useAdminToast();
  const [tab, setTab] = useState<"grievances" | "inquiries">("grievances");
  const [grievances, setGrievances] = useState(initialGrievances);
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [remarksDraft, setRemarksDraft] = useState<Record<string, string>>({});

  const filteredGrievances = useMemo(() => {
    if (statusFilter === "All") return grievances;
    return grievances.filter((g) => g.status === statusFilter);
  }, [grievances, statusFilter]);

  async function updateGrievanceStatus(
    id: string,
    status: AdminGrievance["status"]
  ) {
    const res = await fetch(`/api/grievances/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setGrievances((prev) =>
        prev.map((g) => (g._id === id ? { ...g, status } : g))
      );
      notify(`Grievance updated to ${status}`);
      router.refresh();
    } else {
      notify("Failed to update grievance status", "error");
    }
  }

  async function saveRemarks(id: string) {
    const adminRemarks = remarksDraft[id] ?? "";
    const res = await fetch(`/api/grievances/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminRemarks }),
    });
    if (res.ok) {
      setGrievances((prev) =>
        prev.map((g) => (g._id === id ? { ...g, adminRemarks } : g))
      );
      notify("Admin remarks saved");
    } else {
      notify("Failed to save remarks", "error");
    }
  }

  async function deleteGrievance(id: string) {
    const res = await fetch(`/api/grievances/${id}`, { method: "DELETE" });
    if (res.ok) {
      setGrievances((prev) => prev.filter((g) => g._id !== id));
      notify("Grievance deleted");
      router.refresh();
    } else {
      notify("Failed to delete grievance", "error");
    }
  }

  async function toggleInquiryStatus(item: AdminInquiry) {
    const next = item.status === "New" ? "Replied" : "New";
    const res = await fetch(`/api/inquiries/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) {
      setInquiries((prev) =>
        prev.map((i) => (i._id === item._id ? { ...i, status: next } : i))
      );
      notify(`Inquiry marked as ${next}`);
      router.refresh();
    } else {
      notify("Failed to update inquiry", "error");
    }
  }

  async function deleteInquiry(id: string) {
    const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setInquiries((prev) => prev.filter((i) => i._id !== id));
      notify("Inquiry removed");
      router.refresh();
    } else {
      notify("Failed to delete inquiry", "error");
    }
  }

  return (
    <div className="space-y-6">
      {/* Top Tabs */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setTab("grievances")}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
            tab === "grievances"
              ? "bg-[#0B1F3A] text-[#E5B94B] shadow-sm"
              : "bg-white text-[#0B1F3A] border border-navy/15 hover:bg-navy-50"
          }`}
        >
          <MessageSquareWarning className="w-4 h-4" />
          <span>Student Grievances ({grievances.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setTab("inquiries")}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
            tab === "inquiries"
              ? "bg-[#0B1F3A] text-[#E5B94B] shadow-sm"
              : "bg-white text-[#0B1F3A] border border-navy/15 hover:bg-navy-50"
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>Admission Inquiries ({inquiries.length})</span>
        </button>
      </div>

      {tab === "grievances" ? (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {GRIEVANCE_STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  statusFilter === s
                    ? "bg-[#7A1C1C] text-white"
                    : "bg-white text-[#0B1F3A] border border-navy/15 hover:bg-navy-50"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredGrievances.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 text-center border border-navy/10 text-sm text-slate-500">
                No student grievances match this filter.
              </div>
            ) : (
              filteredGrievances.map((g) => (
                <div
                  key={g._id}
                  className="bg-white rounded-2xl p-5 sm:p-6 border border-navy/10 shadow-card space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-navy-50 text-[#0B1F3A]">
                          {g.ticketId}
                        </span>
                        <span className="text-xs font-bold text-[#7A1C1C]">
                          {g.category}
                        </span>
                        <span className="text-xs text-slate-500">
                          {new Date(g.createdAt).toLocaleDateString("en-IN")}
                        </span>
                      </div>
                      <h3 className="font-serif font-bold text-base text-[#0B1F3A]">
                        {g.studentName}{" "}
                        <span className="font-sans text-xs font-normal text-slate-500">
                          ({g.enrollmentOrRollNo})
                        </span>
                      </h3>
                      <p className="text-xs text-slate-500">
                        {g.email} • {g.phone}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        aria-label={`Status for ${g.ticketId}`}
                        value={g.status}
                        onChange={(e) =>
                          updateGrievanceStatus(
                            g._id,
                            e.target.value as AdminGrievance["status"]
                          )
                        }
                        className="px-3 py-1.5 rounded-xl border border-navy/20 text-xs font-bold bg-white text-[#0B1F3A]"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Review">In Review</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => deleteGrievance(g._id)}
                        className="p-2 rounded-lg border border-maroon/20 text-[#7A1C1C] hover:bg-maroon-50"
                        title="Delete Grievance"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 bg-[#F8FAFC] p-3.5 rounded-xl border border-navy/5">
                    {g.message}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={remarksDraft[g._id] ?? g.adminRemarks}
                      onChange={(e) =>
                        setRemarksDraft((prev) => ({
                          ...prev,
                          [g._id]: e.target.value,
                        }))
                      }
                      placeholder="Add internal/resolution remarks..."
                      className="flex-1 px-3.5 py-2 rounded-xl border border-navy/15 text-xs focus:border-[#C59B27] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => saveRemarks(g._id)}
                      className="px-4 py-2 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#173C6B] shrink-0"
                    >
                      Save Remarks
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center border border-navy/10 text-sm text-slate-500">
              No admission inquiries submitted yet.
            </div>
          ) : (
            inquiries.map((inq) => (
              <div
                key={inq._id}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-navy/10 shadow-card space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-navy-50 text-[#0B1F3A]">
                        {inq.referenceNo}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-gold-50 text-[#0B1F3A] border border-[#C59B27]/40 text-xs font-semibold">
                        {inq.streamInterest}
                      </span>
                      <span className="text-xs text-slate-500">
                        {inq.applicantType}
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-base text-[#0B1F3A]">
                      {inq.subject}
                    </h3>
                    <p className="text-xs text-slate-500">
                      From <strong>{inq.fullName}</strong> • {inq.email} •{" "}
                      {inq.phone}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleInquiryStatus(inq)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                        inq.status === "Replied"
                          ? "bg-emerald-100 text-emerald-900"
                          : "bg-maroon-50 text-[#7A1C1C]"
                      }`}
                    >
                      {inq.status}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteInquiry(inq._id)}
                      className="p-2 rounded-lg border border-maroon/20 text-[#7A1C1C] hover:bg-maroon-50"
                      title="Delete Inquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-sm text-slate-700 bg-[#F8FAFC] p-3.5 rounded-xl border border-navy/5">
                  {inq.message}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
