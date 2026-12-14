"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Bell,
  BookOpen,
  FileCheck2,
  Image as ImageIcon,
  MessageSquareWarning,
  Pin,
  Users,
} from "lucide-react";
import { useAdminToast } from "./AdminToast";

interface OverviewStats {
  noticesTotal: number;
  noticesPinned: number;
  facultyTotal: number;
  syllabiTotal: number;
  disclosuresTotal: number;
  galleryTotal: number;
  openGrievances: number;
  newInquiries: number;
}

interface RecentGrievance {
  _id: string;
  ticketId: string;
  studentName: string;
  category: string;
  status: "Pending" | "In Review" | "Resolved";
  createdAt: string;
}

interface RecentNotice {
  _id: string;
  title: string;
  category: string;
  date: string;
  isPinned: boolean;
  isNew: boolean;
}

const NEXT_STATUS: Record<
  RecentGrievance["status"],
  RecentGrievance["status"]
> = {
  Pending: "In Review",
  "In Review": "Resolved",
  Resolved: "Pending",
};

export function OverviewClient({
  stats,
  initialGrievances,
  initialNotices,
}: {
  stats: OverviewStats;
  initialGrievances: RecentGrievance[];
  initialNotices: RecentNotice[];
}) {
  const router = useRouter();
  const { notify } = useAdminToast();
  const [grievances, setGrievances] = useState(initialGrievances);
  const [notices, setNotices] = useState(initialNotices);

  const openTotal = stats.openGrievances + stats.newInquiries;

  const kpiCards = [
    {
      label: "Total Active Notices",
      value: stats.noticesTotal,
      sub: `${stats.noticesPinned} pinned to ticker`,
      href: "/admin/notices",
      icon: Bell,
      accent: "border-t-[#C59B27]",
    },
    {
      label: "Faculty Members",
      value: stats.facultyTotal,
      sub: "Across 4 academic streams",
      href: "/admin/faculty",
      icon: Users,
      accent: "border-t-[#0B1F3A]",
    },
    {
      label: "Uploaded Syllabi PDFs",
      value: stats.syllabiTotal,
      sub: "B.A. / B.Sc. / B.Com. B.Ed.",
      href: "/admin/syllabi",
      icon: BookOpen,
      accent: "border-t-[#C59B27]",
    },
    {
      label: "NCTE Disclosures",
      value: stats.disclosuresTotal,
      sub: "Mandatory regulatory files",
      href: "/admin/disclosures",
      icon: FileCheck2,
      accent: "border-t-[#0B1F3A]",
    },
    {
      label: "Campus Gallery Photos",
      value: stats.galleryTotal,
      sub: "Workshops, labs & visits",
      href: "/admin/gallery",
      icon: ImageIcon,
      accent: "border-t-[#C59B27]",
    },
    {
      label: "Open Grievances & Inquiries",
      value: openTotal,
      sub: `${stats.openGrievances} open grievances • ${stats.newInquiries} new inquiries`,
      href: "/admin/grievances",
      icon: MessageSquareWarning,
      accent: openTotal > 0 ? "border-t-[#7A1C1C]" : "border-t-emerald-600",
      highlight: openTotal > 0,
    },
  ];

  async function cycleGrievanceStatus(item: RecentGrievance) {
    const next = NEXT_STATUS[item.status];
    const res = await fetch(`/api/grievances/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) {
      setGrievances((prev) =>
        prev.map((g) => (g._id === item._id ? { ...g, status: next } : g))
      );
      notify(`Ticket ${item.ticketId} marked as ${next}`);
      router.refresh();
    } else {
      notify("Failed to update ticket status", "error");
    }
  }

  async function togglePin(item: RecentNotice) {
    const res = await fetch(`/api/notices/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPinned: !item.isPinned }),
    });
    if (res.ok) {
      setNotices((prev) =>
        prev.map((n) =>
          n._id === item._id ? { ...n, isPinned: !n.isPinned } : n
        )
      );
      notify(item.isPinned ? "Unpinned from Home ticker" : "Pinned to Home ticker");
      router.refresh();
    } else {
      notify("Failed to update pin status", "error");
    }
  }

  return (
    <div className="space-y-8">
      {/* 6 Live KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className={`group bg-white rounded-2xl p-6 border border-navy/10 border-t-4 ${card.accent} shadow-card hover:-translate-y-0.5 transition-all flex items-start justify-between gap-4`}
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {card.label}
                </p>
                <p className="font-serif text-3xl font-bold text-[#0B1F3A] mt-2">
                  {card.value}
                </p>
                <p
                  className={`text-xs mt-1.5 font-medium ${
                    card.highlight ? "text-[#7A1C1C]" : "text-slate-500"
                  }`}
                >
                  {card.sub}
                </p>
              </div>
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  card.highlight
                    ? "bg-[#7A1C1C] text-[#E5B94B]"
                    : "bg-[#0B1F3A] text-[#E5B94B]"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity Split Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Latest 5 Student Grievances */}
        <div className="bg-white rounded-2xl border border-navy/10 shadow-card overflow-hidden">
          <div className="px-6 py-4 bg-navy-50/70 border-b border-navy/10 flex items-center justify-between">
            <div>
              <h2 className="font-serif font-bold text-base text-[#0B1F3A]">
                Recent Student Grievances
              </h2>
              <p className="text-[11px] text-slate-500">
                Click status badge to cycle Pending → In Review → Resolved
              </p>
            </div>
            <Link
              href="/admin/grievances"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#7A1C1C] hover:underline"
            >
              <span>Manage All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {grievances.length === 0 ? (
              <p className="p-8 text-center text-xs text-slate-500">
                No student grievances logged yet.
              </p>
            ) : (
              grievances.map((g) => (
                <div
                  key={g._id}
                  className="p-4 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-bold text-[#0B1F3A]">
                      {g.ticketId}
                    </p>
                    <p className="text-sm font-semibold text-[#0B1F3A] truncate">
                      {g.studentName}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {g.category} •{" "}
                      {new Date(g.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => cycleGrievanceStatus(g)}
                    className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-colors ${
                      g.status === "Resolved"
                        ? "bg-emerald-100 text-emerald-900 hover:bg-emerald-200"
                        : g.status === "In Review"
                        ? "bg-amber-100 text-amber-900 hover:bg-amber-200"
                        : "bg-maroon-50 text-[#7A1C1C] hover:bg-maroon-100"
                    }`}
                  >
                    {g.status}
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Latest 5 Published Circulars */}
        <div className="bg-white rounded-2xl border border-navy/10 shadow-card overflow-hidden">
          <div className="px-6 py-4 bg-navy-50/70 border-b border-navy/10 flex items-center justify-between">
            <div>
              <h2 className="font-serif font-bold text-base text-[#0B1F3A]">
                Latest Published Circulars
              </h2>
              <p className="text-[11px] text-slate-500">
                Quick Pin toggle updates the Home Page Highlights ticker
              </p>
            </div>
            <Link
              href="/admin/notices"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#7A1C1C] hover:underline"
            >
              <span>Manage All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {notices.length === 0 ? (
              <p className="p-8 text-center text-xs text-slate-500">
                No notices published yet.
              </p>
            ) : (
              notices.map((n) => (
                <div
                  key={n._id}
                  className="p-4 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="font-semibold text-[#7A1C1C]">
                        {n.category}
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500">
                        {new Date(n.date).toLocaleDateString("en-IN")}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#0B1F3A] truncate mt-0.5">
                      {n.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => togglePin(n)}
                      className={`p-2 rounded-lg border text-xs font-semibold transition-colors ${
                        n.isPinned
                          ? "bg-[#C59B27] text-[#091B33] border-[#C59B27]"
                          : "bg-white text-slate-500 border-navy/15 hover:bg-navy-50"
                      }`}
                      title={n.isPinned ? "Pinned to Ticker" : "Pin to Ticker"}
                    >
                      <Pin className="w-3.5 h-3.5" />
                    </button>
                    <Link
                      href="/admin/notices"
                      className="px-2.5 py-1.5 rounded-lg border border-navy/15 text-xs font-semibold text-[#0B1F3A] hover:bg-navy-50"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
