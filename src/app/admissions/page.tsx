"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  FileCheck,
  FlaskConical,
  Info,
  Shield,
  UserCheck,
} from "lucide-react";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { AdmissionsHero } from "@/components/admissions/AdmissionsHero";
import { InteractiveFeeStructure } from "@/components/admissions/InteractiveFeeStructure";
import { DocumentsChecklistAndFaq } from "@/components/admissions/DocumentsChecklistAndFaq";
import { useLanguage } from "@/context/LanguageContext";

const STREAM_META = [
  { icon: BookOpen, accent: "border-t-[#7A1C1C]" },
  { icon: FlaskConical, accent: "border-t-[#0B1F3A]" },
  { icon: Briefcase, accent: "border-t-[#C59B27]" },
];

const STEP_ICONS = [ClipboardList, UserCheck, FileCheck, CreditCard];

export default function AdmissionsPage() {
  const { t } = useLanguage();

  return (
    <div>
      <AdmissionsHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Section A: Eligibility Criteria */}
        <section id="eligibility" className="space-y-8">
          <FadeInSection>
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-navy/10 border-l-4 border-l-[#7A1C1C] shadow-institutional space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maroon-50 text-[#7A1C1C] text-xs font-bold uppercase tracking-wide">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{t.admissions.eligibility.badge}</span>
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                {t.admissions.eligibility.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {t.admissions.eligibility.p1}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.admissions.eligibility.p2}
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.admissions.eligibility.streams.map((item, i) => {
              const meta = STREAM_META[i];
              const Icon = meta.icon;
              return (
                <FadeInSection key={item.name} delay={i * 0.07}>
                  <div
                    className={`bg-white rounded-2xl p-6 border border-navy/10 border-t-4 ${meta.accent} shadow-card h-full`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-[#0B1F3A]">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </section>

        {/* Section B: Step-by-Step Selection Process */}
        <section className="space-y-8">
          <FadeInSection>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {t.admissions.selection.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                {t.admissions.selection.heading}
              </h2>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.admissions.selection.steps.map((item, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <FadeInSection key={item.step} delay={i * 0.07}>
                  <div className="bg-white rounded-2xl p-6 border border-navy/10 border-t-4 border-t-[#C59B27] shadow-card h-full">
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 rounded-full bg-[#0B1F3A] text-[#E5B94B] text-xs font-bold">
                        {item.step}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-maroon-50 text-[#7A1C1C] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="font-serif font-bold text-lg text-[#0B1F3A]">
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
        </section>

        {/* Section C: Interactive Fee Structure */}
        <FadeInSection>
          <InteractiveFeeStructure />
        </FadeInSection>

        {/* Section D: UP State Reservation Policy */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
              {t.admissions.reservation.eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
              {t.admissions.reservation.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-navy/10 shadow-card space-y-4">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <Shield className="w-5 h-5 text-[#7A1C1C]" />
                <h3 className="font-serif text-lg font-bold text-[#0B1F3A]">
                  {t.admissions.reservation.verticalTitle}
                </h3>
              </div>
              <div className="space-y-2.5">
                {t.admissions.reservation.vertical.map((r) => (
                  <div
                    key={r.category}
                    className="flex items-center justify-between text-xs sm:text-sm py-2 px-3.5 rounded-xl bg-[#F8FAFC] border border-navy/5"
                  >
                    <span className="text-slate-700">{r.category}</span>
                    <span className="font-bold text-[#0B1F3A]">{r.quota}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-navy/10 shadow-card space-y-4">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <Shield className="w-5 h-5 text-[#C59B27]" />
                <h3 className="font-serif text-lg font-bold text-[#0B1F3A]">
                  {t.admissions.reservation.horizontalTitle}
                </h3>
              </div>
              <div className="space-y-2.5">
                {t.admissions.reservation.horizontal.map((r) => (
                  <div
                    key={r.category}
                    className="flex items-center justify-between gap-2 text-xs sm:text-sm py-2 px-3.5 rounded-xl bg-[#F8FAFC] border border-navy/5"
                  >
                    <span className="text-slate-700">{r.category}</span>
                    <span className="font-bold text-[#7A1C1C] text-right">
                      {r.quota}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-4 rounded-xl bg-white border border-navy/10 text-xs text-slate-600 leading-relaxed">
            <Info className="w-4 h-4 text-[#7A1C1C] shrink-0 mt-0.5" />
            <p>
              <strong>{t.admissions.reservation.noteTitle}</strong>{" "}
              {t.admissions.reservation.noteBody}
            </p>
          </div>
        </section>

        {/* Section E & F */}
        <DocumentsChecklistAndFaq />

        {/* Bottom Conversion Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-[#0B1F3A] to-[#7A1C1C] text-white p-8 sm:p-10 border border-[#C59B27]/40 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-white">
              {t.admissions.bottomCta.heading}
            </h2>
            <p className="mt-1.5 text-sm text-slate-200">
              {t.admissions.bottomCta.sub}
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5 shrink-0">
            <Link
              href="/curriculum"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C59B27] hover:bg-[#A8811B] text-[#091B33] font-bold text-xs sm:text-sm transition-colors"
            >
              <span>{t.admissions.bottomCta.btn1}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-xs sm:text-sm transition-colors"
            >
              <span>{t.admissions.bottomCta.btn2}</span>
              <ArrowRight className="w-4 h-4 text-[#E5B94B]" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
