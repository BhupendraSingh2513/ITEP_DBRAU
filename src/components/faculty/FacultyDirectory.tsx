"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  Award,
  BookOpen,
  GraduationCap,
  Mail,
  Search,
  UserCheck,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translateCategory, Lang } from "@/lib/translations";

export interface FacultyRecord {
  _id: string;
  name: string;
  designation: string;
  stream: "Education" | "Liberal Arts" | "Sciences" | "Commerce";
  qualifications: string;
  specialization: string;
  email: string;
  imageUrl: string;
}

const STREAM_PILLS = [
  "All Faculty",
  "Education",
  "Liberal Arts",
  "Sciences",
  "Commerce",
] as const;

const DESIGNATION_OPTIONS = [
  "All Designations",
  "Head of Department",
  "Professor",
  "Associate Professor",
  "Assistant Professor",
] as const;

function getInitials(name: string): string {
  return name
    .replace(/^(Prof\.|Dr\.|\(Dr\.\))\s*/gi, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() || "")
    .join("");
}

function getCoursesForStream(
  stream: FacultyRecord["stream"],
  lang: Lang
): string[] {
  if (lang === "hi") {
    switch (stream) {
      case "Education":
        return [
          "शिक्षा के आधार एवं NEP 2020",
          "शैक्षिक मनोविज्ञान एवं मूल्यांकन",
          "सूक्ष्म-शिक्षण एवं 16-सप्ताह इंटर्नशिप पर्यवेक्षण",
        ];
      case "Liberal Arts":
        return [
          "B.A. B.Ed. मुख्य / गौण अनुशासनात्मक विषय",
          "सामाजिक विज्ञान एवं भाषा शिक्षणशास्त्र",
          "भारतीय ज्ञान परंपरा (IKS) सेमिनार",
        ];
      case "Sciences":
        return [
          "B.Sc. B.Ed. मुख्य विज्ञान एवं STEM प्रयोगशालाएँ",
          "भौतिक / जीव विज्ञान एवं गणित शिक्षणशास्त्र",
          "ICT एवं वर्चुअल प्रयोगशाला डिज़ाइन",
        ];
      case "Commerce":
        return [
          "B.Com. B.Ed. वित्तीय लेखांकन एवं व्यावसायिक अर्थशास्त्र",
          "वाणिज्य एवं लेखाशास्त्र शिक्षणशास्त्र",
          "उद्यमिता एवं वित्तीय साक्षरता",
        ];
    }
  }
  switch (stream) {
    case "Education":
      return [
        "Foundations of Education & NEP 2020",
        "Educational Psychology & Assessment",
        "Micro-Teaching & 16-Week Internship Supervision",
      ];
    case "Liberal Arts":
      return [
        "B.A. B.Ed. Disciplinary Major / Minor Papers",
        "Pedagogy of Social Sciences & Languages",
        "Indian Knowledge Systems (IKS) Seminar",
      ];
    case "Sciences":
      return [
        "B.Sc. B.Ed. Core Science & STEM Labs",
        "Pedagogy of Physical / Biological Sciences & Maths",
        "ICT & Virtual Laboratory Design",
      ];
    case "Commerce":
      return [
        "B.Com. B.Ed. Financial Accounting & Business Economics",
        "Pedagogy of Commerce & Accountancy",
        "Entrepreneurship & Financial Literacy",
      ];
  }
}

export function FacultyDirectory({ faculty }: { faculty: FacultyRecord[] }) {
  const { lang, t } = useLanguage();
  const dir = t.faculty.directory;
  const [stream, setStream] = useState<string>("All Faculty");
  const [designation, setDesignation] = useState<string>("All Designations");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<FacultyRecord | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    return faculty.filter((f) => {
      const matchStream = stream === "All Faculty" || f.stream === stream;
      const matchDesig =
        designation === "All Designations" || f.designation === designation;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.qualifications.toLowerCase().includes(q) ||
        f.specialization.toLowerCase().includes(q);
      return matchStream && matchDesig && matchQ;
    });
  }, [faculty, stream, designation, query]);

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-navy/10 shadow-card space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter faculty by stream"
          >
            {STREAM_PILLS.map((s) => (
              <button
                key={s}
                type="button"
                role="tab"
                aria-selected={stream === s}
                onClick={() => setStream(s)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                  stream === s
                    ? "bg-[#0B1F3A] text-[#E5B94B] shadow-sm"
                    : "bg-[#F8FAFC] text-[#0B1F3A] border border-navy/15 hover:bg-navy-50"
                }`}
              >
                {translateCategory(s, lang)}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <select
              aria-label={dir.allDesignations}
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-navy/15 bg-white text-xs sm:text-sm text-[#0B1F3A] font-semibold focus:border-[#C59B27] focus:outline-none"
            >
              {DESIGNATION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === "All Designations"
                    ? dir.allDesignations
                    : translateCategory(opt, lang)}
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
                placeholder={dir.searchPlaceholder}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-navy/15 bg-white text-xs sm:text-sm text-[#0B1F3A] focus:border-[#C59B27] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <p className="text-xs font-medium text-slate-500">
          {dir.showing} <strong>{filtered.length}</strong> {dir.of}{" "}
          {faculty.length} {dir.scholars}
        </p>
      </div>

      {/* Faculty Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center border border-navy/10 text-slate-500 text-sm">
          {dir.empty}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((person) => {
            const isSenior =
              person.designation === "Head of Department" ||
              person.designation === "Professor";
            const areas = person.specialization
              .split(/,|&/)
              .map((a) => a.trim())
              .filter(Boolean);
            const showFallback = !person.imageUrl || brokenImages[person._id];

            return (
              <article
                key={person._id}
                className="bg-white rounded-2xl border border-navy/10 shadow-card overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 transition-transform"
              >
                <div>
                  <div className="flex items-center gap-4 p-5 bg-navy-50/60 border-b border-navy/10">
                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-[#C59B27]/80 shrink-0 bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center font-serif font-bold text-lg">
                      {showFallback ? (
                        <span>{getInitials(person.name)}</span>
                      ) : (
                        <Image
                          src={person.imageUrl}
                          alt={person.name}
                          fill
                          onError={() =>
                            setBrokenImages((prev) => ({
                              ...prev,
                              [person._id]: true,
                            }))
                          }
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            isSenior
                              ? "bg-[#C59B27] text-[#091B33]"
                              : "bg-[#7A1C1C] text-white"
                          }`}
                        >
                          {translateCategory(person.designation, lang)}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white text-[#0B1F3A] border border-navy/15">
                          {translateCategory(person.stream, lang)}
                        </span>
                      </div>
                      <h3 className="font-serif font-bold text-base text-[#0B1F3A] leading-snug">
                        {person.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 space-y-3 text-xs sm:text-sm text-slate-700">
                    <div className="flex items-start gap-2">
                      <Award className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#0B1F3A]">
                          {dir.qualificationsLabel}
                        </strong>{" "}
                        {person.qualifications}
                      </span>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A1C1C] mb-1.5 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{dir.areasLabel}</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {areas.map((area) => (
                          <span
                            key={area}
                            className="px-2.5 py-0.5 rounded-md bg-[#F8FAFC] border border-navy/10 text-[11px] font-medium text-[#0B1F3A]"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${person.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#7A1C1C] truncate transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#7A1C1C] shrink-0" />
                    <span className="truncate">{person.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelected(person)}
                    className="px-3 py-1.5 rounded-lg bg-[#0B1F3A] hover:bg-[#173C6B] text-white text-[11px] font-semibold shrink-0 transition-colors"
                  >
                    {dir.viewProfileBtn}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Academic Profile Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="faculty-profile-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#C59B27]/50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0B1F3A] text-white px-6 py-5 flex items-center justify-between border-b-2 border-[#C59B27]">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-[#C59B27]/50 flex items-center justify-center font-serif font-bold text-[#E5B94B]">
                  {getInitials(selected.name)}
                </div>
                <div>
                  <h3
                    id="faculty-profile-title"
                    className="font-serif font-bold text-lg text-white"
                  >
                    {selected.name}
                  </h3>
                  <p className="text-xs text-[#E5B94B] font-semibold">
                    {translateCategory(selected.designation, lang)} •{" "}
                    {translateCategory(selected.stream, lang)} {dir.streamSuffix}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-200"
                aria-label={dir.closeBtn}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm text-slate-700">
              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-navy/10">
                <p className="text-xs font-bold uppercase tracking-wider text-[#7A1C1C]">
                  {dir.modalQualsTitle}
                </p>
                <p className="mt-1 font-semibold text-[#0B1F3A]">
                  {selected.qualifications}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-1.5 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-[#C59B27]" />
                  <span>{dir.modalExpTitle}</span>
                </p>
                <p className="text-xs sm:text-sm leading-relaxed">
                  {dir.modalExpPrefix}{" "}
                  <strong>{selected.specialization}</strong>
                  {dir.modalExpSuffix}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-2 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#7A1C1C]" />
                  <span>{dir.modalCoursesTitle}</span>
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm">
                  {getCoursesForStream(selected.stream, lang).map((course) => (
                    <li key={course} className="flex items-start gap-2">
                      <span className="text-[#C59B27] font-bold">•</span>
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <a
                href={`mailto:${selected.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#7A1C1C] hover:bg-[#581212] text-white text-xs font-semibold"
              >
                <Mail className="w-3.5 h-3.5 text-[#E5B94B]" />
                <span>
                  {dir.emailBtnPrefix} {selected.email}
                </span>
              </a>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-xl border border-navy/20 text-[#0B1F3A] text-xs font-semibold hover:bg-white"
              >
                {dir.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
