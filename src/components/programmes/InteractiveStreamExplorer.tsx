"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  FlaskConical,
  GraduationCap,
  Layers,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type StreamKey = "B.A. B.Ed." | "B.Sc. B.Ed." | "B.Com. B.Ed.";

const STREAM_ICONS: Record<StreamKey, React.ElementType> = {
  "B.A. B.Ed.": BookOpen,
  "B.Sc. B.Ed.": FlaskConical,
  "B.Com. B.Ed.": Briefcase,
};

export function InteractiveStreamExplorer() {
  const { t } = useLanguage();
  const [active, setActive] = useState<StreamKey>("B.A. B.Ed.");
  const current = t.programmes.explorer.details[active];
  const Icon = STREAM_ICONS[active];

  return (
    <section id="stream-explorer" className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
            {t.programmes.explorer.eyebrow}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
            {t.programmes.explorer.heading}
          </h2>
        </div>

        <div
          className="inline-flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-navy/10 shadow-sm"
          role="tablist"
          aria-label="Select ITEP Stream"
        >
          {(Object.keys(STREAM_ICONS) as StreamKey[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active === key}
              onClick={() => setActive(key)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                active === key
                  ? "bg-[#0B1F3A] text-[#E5B94B] shadow-sm"
                  : "text-[#0B1F3A] hover:bg-navy-50"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-navy/10 border-t-4 border-t-[#C59B27] shadow-institutional">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <span className="inline-block px-3 py-0.5 rounded-full bg-maroon-50 text-[#7A1C1C] text-xs font-bold mb-1">
                  {current.badge}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                  {active}
                </h3>
                <p className="text-xs font-semibold text-slate-500">
                  {current.fullName}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-[#7A1C1C] shrink-0 mt-1" />
                <p>
                  <strong className="text-[#0B1F3A]">
                    {t.programmes.explorer.stageCoverageLabel}
                  </strong>{" "}
                  {current.stageCoverage}
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <GraduationCap className="w-4 h-4 text-[#7A1C1C] shrink-0 mt-1" />
                <p>
                  <strong className="text-[#0B1F3A]">
                    {t.programmes.explorer.idealForLabel}
                  </strong>{" "}
                  {current.idealFor}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-2.5">
                {t.programmes.explorer.disciplinesTitle}
              </p>
              <div className="flex flex-wrap gap-2">
                {current.disciplines.map((d) => (
                  <span
                    key={d}
                    className="px-3 py-1 rounded-lg bg-[#F8FAFC] border border-navy/15 text-xs font-semibold text-[#0B1F3A]"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F8FAFC] rounded-2xl p-6 border border-navy/10 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A1C1C] mb-3">
                {t.programmes.explorer.highlightsTitle}
              </p>
              <ul className="space-y-2.5">
                {current.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-navy/10 space-y-2.5">
              <Link
                href="/curriculum"
                className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#173C6B] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>{t.programmes.explorer.btnSyllabus}</span>
                <ArrowRight className="w-4 h-4 text-[#E5B94B]" />
              </Link>
              <Link
                href="/admissions"
                className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#7A1C1C] hover:bg-[#581212] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>{t.programmes.explorer.btnApply}</span>
                <ArrowRight className="w-4 h-4 text-[#E5B94B]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
