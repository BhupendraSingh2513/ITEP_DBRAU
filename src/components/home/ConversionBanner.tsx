"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, PhoneCall } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ConversionBanner() {
  const { t } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0B1F3A] via-[#132E52] to-[#7A1C1C] text-white p-8 sm:p-12 border border-[#C59B27]/40 shadow-2xl">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#E5B94B]">
              {t.home.conversion.eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
              {t.home.conversion.heading}
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              {t.home.conversion.sub}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href="https://ncet.samarth.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C59B27] hover:bg-[#A8811B] text-[#091B33] font-bold text-sm shadow-lg transition-colors"
            >
              <span>{t.home.conversion.ctaPrimary}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold text-sm transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-[#E5B94B]" aria-hidden="true" />
              <span>{t.home.conversion.ctaSecondary}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
