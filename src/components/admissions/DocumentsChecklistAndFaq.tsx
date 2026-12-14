"use client";

import React, { useState } from "react";
import { CheckSquare, Square, ChevronDown, HelpCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function DocumentsChecklistAndFaq() {
  const { t } = useLanguage();
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleDoc = (idx: number) =>
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));

  const completedCount = Object.values(checked).filter(Boolean).length;

  return (
    <div className="space-y-16">
      {/* Section E: Mandatory Documents Checklist */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-navy/10 shadow-card space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
              {t.admissions.checklist.eyebrow}
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#0B1F3A] mt-1">
              {t.admissions.checklist.heading}
            </h2>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-gold-50 text-[#0B1F3A] border border-[#C59B27]/40 text-xs font-bold shrink-0">
            {completedCount} {t.admissions.checklist.ofText}{" "}
            {t.admissions.checklist.items.length}{" "}
            {t.admissions.checklist.readySuffix}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {t.admissions.checklist.items.map((doc, idx) => {
            const isChecked = Boolean(checked[idx]);
            return (
              <button
                key={doc}
                type="button"
                onClick={() => toggleDoc(idx)}
                className={`text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                  isChecked
                    ? "bg-emerald-50/70 border-emerald-200 text-emerald-950"
                    : "bg-[#F8FAFC] border-navy/10 hover:border-[#C59B27]/50 text-slate-700"
                }`}
              >
                {isChecked ? (
                  <CheckSquare className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-[#0B1F3A]/40 shrink-0 mt-0.5" />
                )}
                <span className="text-xs sm:text-sm font-medium leading-snug">
                  {doc}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section F: Admissions FAQ */}
      <section className="max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.admissions.faq.eyebrow}</span>
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
            {t.admissions.faq.heading}
          </h2>
        </div>

        <div className="space-y-3">
          {t.admissions.faq.items.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-2xl border border-navy/10 shadow-card overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-navy-50/40 transition-colors"
                >
                  <span className="font-serif font-bold text-sm sm:text-base text-[#0B1F3A]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#7A1C1C] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
