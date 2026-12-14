"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function HomeFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
          <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.home.faq.eyebrow}</span>
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
          {t.home.faq.heading}
        </h2>
      </div>

      <div className="space-y-3">
        {t.home.faq.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="bg-white rounded-2xl border border-navy/10 shadow-card overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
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
  );
}
