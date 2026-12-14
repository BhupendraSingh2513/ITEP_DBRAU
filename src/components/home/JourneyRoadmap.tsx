"use client";

import React from "react";
import Link from "next/link";
import {
  ClipboardCheck,
  UserCheck,
  BookOpenCheck,
  Award,
  ArrowRight,
} from "lucide-react";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";

const STEP_ICONS = [ClipboardCheck, UserCheck, BookOpenCheck, Award];

export function JourneyRoadmap() {
  const { t } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
          {t.home.journey.eyebrow}
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
          {t.home.journey.heading}
        </h2>
        <p className="mt-2 text-sm text-slate-600">{t.home.journey.sub}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {t.home.journey.steps.map((item, i) => {
          const Icon = STEP_ICONS[i];
          return (
            <FadeInSection key={item.step} delay={i * 0.08}>
              <div className="bg-white rounded-2xl p-6 border border-navy/10 shadow-card h-full relative">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#0B1F3A] text-[#E5B94B] text-xs font-bold">
                    {item.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-maroon-50 text-[#7A1C1C] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </FadeInSection>
          );
        })}
      </div>

      <div className="mt-8 bg-[#0B1F3A] text-white rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-b-4 border-[#C59B27]">
        <div>
          <p className="font-serif font-bold text-base sm:text-lg">
            {t.home.journey.ctaTitle}
          </p>
          <p className="text-xs sm:text-sm text-slate-300">
            {t.home.journey.ctaSub}
          </p>
        </div>
        <Link
          href="/admissions"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C59B27] hover:bg-[#A8811B] text-[#091B33] font-bold text-xs sm:text-sm shrink-0 transition-colors"
        >
          <span>{t.home.journey.ctaBtn}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
