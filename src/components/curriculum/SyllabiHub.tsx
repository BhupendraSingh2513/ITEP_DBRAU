"use client";

import React, { useMemo, useState } from "react";
import { BookOpen, Download, ExternalLink, Search } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translateCategory } from "@/lib/translations";

export interface SyllabusRecord {
  _id: string;
  programme: "B.A. B.Ed." | "B.Sc. B.Ed." | "B.Com. B.Ed.";
  semester: number;
  title: string;
  nepCategory: string;
  credits: number;
  pdfUrl: string;
}

const STREAM_PILLS = [
  "All Streams",
  "B.A. B.Ed.",
  "B.Sc. B.Ed.",
  "B.Com. B.Ed.",
] as const;

export function SyllabiHub({ syllabi }: { syllabi: SyllabusRecord[] }) {
  const { lang, t } = useLanguage();
  const sh = t.curriculum.syllabiHub;
  const [programmeFilter, setProgrammeFilter] = useState<string>("All Streams");
  const [semFilter, setSemFilter] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filteredSyllabi = useMemo(() => {
    return syllabi.filter((s) => {
      const matchProg =
        programmeFilter === "All Streams" || s.programme === programmeFilter;
      const matchSem = semFilter === "All" || s.semester === Number(semFilter);
      const matchQ =
        !query.trim() ||
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.nepCategory.toLowerCase().includes(query.toLowerCase());
      return matchProg && matchSem && matchQ;
    });
  }, [syllabi, programmeFilter, semFilter, query]);

  return (
    <section id="syllabi-hub" className="space-y-6 scroll-mt-24">
      <div id="syllabus-hub" className="scroll-mt-24" />
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
          {sh.eyebrow}
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
          {sh.heading}
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">{sh.sub}</p>
      </div>

      {/* Filter Controls */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-navy/10 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {STREAM_PILLS.map((pill) => (
            <button
              key={pill}
              type="button"
              onClick={() => setProgrammeFilter(pill)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                programmeFilter === pill
                  ? "bg-[#0B1F3A] text-[#E5B94B] shadow-sm"
                  : "bg-[#F8FAFC] text-[#0B1F3A] border border-navy/15 hover:bg-navy-50"
              }`}
            >
              {pill === "All Streams" ? translateCategory(pill, lang) : pill}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <select
            aria-label={sh.allSemesters}
            value={semFilter}
            onChange={(e) => setSemFilter(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-navy/15 bg-white text-xs sm:text-sm text-[#0B1F3A] font-semibold focus:border-[#C59B27] focus:outline-none"
          >
            <option value="All">{sh.allSemesters}</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
              <option key={s} value={s}>
                {sh.semOption} {s}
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
              placeholder={sh.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-navy/15 bg-white text-xs sm:text-sm text-[#0B1F3A] focus:border-[#C59B27] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Syllabus Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSyllabi.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl p-10 text-center border border-navy/10 text-slate-500 text-sm">
            {sh.empty}
          </div>
        ) : (
          filteredSyllabi.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl p-5 border border-navy/10 shadow-card flex flex-col justify-between gap-4 hover:-translate-y-0.5 transition-transform"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#0B1F3A] text-[#E5B94B]">
                    {item.programme}
                  </span>
                  <span className="text-xs font-bold text-[#7A1C1C]">
                    {sh.semShort} {item.semester} • {item.credits} {sh.creditsWord}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-base text-[#0B1F3A] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
                  <span>{item.nepCategory}</span>
                </p>
              </div>

              <a
                href={item.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy-50 hover:bg-[#0B1F3A] hover:text-white text-[#0B1F3A] text-xs font-bold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{sh.downloadBtn}</span>
                <ExternalLink className="w-3 h-3 opacity-75" />
              </a>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
