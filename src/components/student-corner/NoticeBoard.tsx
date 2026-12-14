"use client";

import React, { useMemo, useState } from "react";
import { Search, FileText, Pin, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translateCategory, formatDateLocale, Lang } from "@/lib/translations";

export interface NoticeRecord {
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
  "All Notices",
  "Admission",
  "Scholarship",
  "Exam & Timetable",
  "General",
] as const;

function formatMonthKey(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function formatMonthLabel(key: string, lang: Lang): string {
  const [y, m] = key.split("-");
  const d = new Date(Number(y), Number(m) - 1, 1);
  return d.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
    month: "short",
    year: "numeric",
  });
}

export function NoticeBoard({ notices }: { notices: NoticeRecord[] }) {
  const { lang, t } = useLanguage();
  const ns = t.studentCorner.noticesSection;
  const [category, setCategory] = useState<string>("All Notices");
  const [monthFilter, setMonthFilter] = useState<string>("All");
  const [query, setQuery] = useState("");

  const monthOptions = useMemo(() => {
    const keys = Array.from(new Set(notices.map((n) => formatMonthKey(n.date))));
    return keys.sort((a, b) => (a < b ? 1 : -1));
  }, [notices]);

  const filtered = useMemo(() => {
    return notices.filter((n) => {
      const matchCat = category === "All Notices" || n.category === category;
      const matchMonth =
        monthFilter === "All" || formatMonthKey(n.date) === monthFilter;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.description.toLowerCase().includes(q);
      return matchCat && matchMonth && matchQ;
    });
  }, [notices, category, monthFilter, query]);

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-navy/10 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                category === cat
                  ? "bg-[#0B1F3A] text-[#E5B94B] shadow-sm"
                  : "bg-[#F8FAFC] text-[#0B1F3A] border border-navy/15 hover:bg-navy-50"
              }`}
            >
              {cat === "All Notices"
                ? lang === "hi"
                  ? "सभी सूचनाएँ"
                  : "All Notices"
                : translateCategory(cat, lang)}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <select
            aria-label={ns.allMonths}
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-navy/15 bg-white text-xs sm:text-sm text-[#0B1F3A] font-semibold focus:border-[#C59B27] focus:outline-none"
          >
            <option value="All">{ns.allMonths}</option>
            {monthOptions.map((key) => (
              <option key={key} value={key}>
                {formatMonthLabel(key, lang)}
              </option>
            ))}
          </select>

          <div className="relative w-full sm:w-64">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ns.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-navy/15 bg-white text-xs sm:text-sm text-[#0B1F3A] focus:border-[#C59B27] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Notices List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-navy/10 text-slate-500 text-sm">
            {ns.empty}
          </div>
        ) : (
          filtered.map((notice) => (
            <article
              key={notice._id}
              className={`bg-white rounded-2xl p-5 sm:p-6 border shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                notice.isPinned
                  ? "border-navy/15 border-l-4 border-l-[#C59B27]"
                  : "border-navy/10"
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  {notice.isPinned && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold-50 text-[#0B1F3A] border border-[#C59B27]/50 text-[11px] font-bold">
                      <Pin className="w-3 h-3 text-[#7A1C1C]" />
                      {ns.pinned}
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 rounded-full bg-navy-50 text-[#0B1F3A] text-[11px] font-semibold">
                    {translateCategory(notice.category, lang)}
                  </span>
                  <span className="text-xs text-slate-500">
                    {formatDateLocale(notice.date, lang)}
                  </span>
                  {notice.isNew && (
                    <span className="px-2 py-0.5 rounded-full bg-[#7A1C1C] text-white text-[10px] font-bold uppercase animate-pulse">
                      {ns.newBadge}
                    </span>
                  )}
                </div>

                <h3 className="font-serif font-bold text-base sm:text-lg text-[#0B1F3A]">
                  {notice.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {notice.description}
                </p>
              </div>

              {notice.pdfUrl && (
                <a
                  href={notice.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#7A1C1C] hover:bg-[#581212] text-white text-xs font-semibold shrink-0 transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#E5B94B]" />
                  <span>{ns.viewPdf}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
}
