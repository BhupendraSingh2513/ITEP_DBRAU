"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  Layers,
  School,
  Sparkles,
} from "lucide-react";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { ProgrammesHero } from "@/components/programmes/ProgrammesHero";
import { InteractiveStreamExplorer } from "@/components/programmes/InteractiveStreamExplorer";
import { useLanguage } from "@/context/LanguageContext";

const CREDIT_ICONS = [BookOpen, GraduationCap, School, Sparkles];
const CAREER_ICONS = [FileCheck2, Building2, Award];

export default function ProgrammesPage() {
  const { t } = useLanguage();

  return (
    <div>
      <ProgrammesHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Section A: Interactive Programme Comparison Matrix */}
        <section id="comparison-matrix" className="space-y-6">
          <FadeInSection>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {t.programmes.matrix.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                {t.programmes.matrix.heading}
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl">
                {t.programmes.matrix.sub}
              </p>
            </div>
          </FadeInSection>

          <div className="overflow-x-auto rounded-2xl border border-navy/10 bg-white shadow-institutional">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
                  {t.programmes.matrix.cols.map((col) => (
                    <th key={col} className="py-4 px-5">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {t.programmes.matrix.rows.map((row, idx) => (
                  <tr
                    key={row.programme}
                    className={idx % 2 === 1 ? "bg-[#F8FAFC]" : "bg-white"}
                  >
                    <td className="py-4 px-5 align-top">
                      <p className="font-serif font-bold text-base text-[#0B1F3A]">
                        {row.programme}
                      </p>
                      <p className="text-xs text-[#7A1C1C] font-medium mt-0.5">
                        {row.fullName}
                      </p>
                    </td>
                    <td className="py-4 px-5 align-top">
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-gold-50 text-[#0B1F3A] border border-[#C59B27]/40 text-xs font-semibold">
                        {row.stages}
                      </span>
                    </td>
                    <td className="py-4 px-5 align-top font-semibold text-[#0B1F3A] whitespace-nowrap">
                      {row.duration}
                    </td>
                    <td className="py-4 px-5 align-top text-xs sm:text-sm">
                      {row.intake}
                    </td>
                    <td className="py-4 px-5 align-top text-xs sm:text-sm leading-relaxed">
                      {row.eligibility}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section B: Interactive Deep-Dive Stream Explorer */}
        <FadeInSection>
          <InteractiveStreamExplorer />
        </FadeInSection>

        {/* Section C: NEP 2020 Multiple Entry & Exit Pathways */}
        <section id="entry-exit" className="space-y-8">
          <FadeInSection>
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {t.programmes.exitPathways.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                {t.programmes.exitPathways.heading}
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                {t.programmes.exitPathways.sub}
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.programmes.exitPathways.steps.map((step, i) => (
              <FadeInSection key={step.year} delay={i * 0.07}>
                <div className="bg-white rounded-2xl p-6 border border-navy/10 border-t-4 border-t-[#0B1F3A] shadow-card h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="w-8 h-8 rounded-full bg-[#0B1F3A] text-[#E5B94B] font-bold text-sm flex items-center justify-center">
                        {i + 1}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-gold-50 text-[#0B1F3A] border border-[#C59B27]/40">
                        {step.credits}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold text-[#7A1C1C] uppercase tracking-wide">
                      {step.year}
                    </p>
                    <h3 className="font-serif font-bold text-lg text-[#0B1F3A] mt-1">
                      {step.credential}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A]">
                    <CheckCircle2 className="w-4 h-4 text-[#C59B27]" />
                    <span>{t.programmes.exitPathways.abcTag}</span>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </section>

        {/* Section D: Credit Distribution */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-navy/10 shadow-card space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {t.programmes.creditArch.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                {t.programmes.creditArch.heading}
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1F3A] text-[#E5B94B] text-xs font-bold shrink-0">
              <Layers className="w-4 h-4" />
              <span>{t.programmes.creditArch.totalBadge}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.programmes.creditArch.cards.map((item, i) => {
              const Icon = CREDIT_ICONS[i];
              return (
                <FadeInSection key={item.title} delay={i * 0.06}>
                  <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-navy/10 h-full">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-serif text-2xl font-black text-[#7A1C1C]">
                        {item.share}
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-base text-[#0B1F3A]">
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

        {/* Section E: Teaching Eligibility & Career Scope */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
              {t.programmes.careerScope.eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
              {t.programmes.careerScope.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.programmes.careerScope.cards.map((item, i) => {
              const Icon = CAREER_ICONS[i];
              return (
                <FadeInSection key={item.title} delay={i * 0.07}>
                  <div className="bg-white rounded-2xl p-6 border border-navy/10 border-t-4 border-t-[#7A1C1C] shadow-card h-full">
                    <div className="w-11 h-11 rounded-xl bg-[#7A1C1C] text-[#E5B94B] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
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

        {/* Section F: Bottom Conversion CTA Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-[#0B1F3A] to-[#7A1C1C] text-white p-8 sm:p-10 border border-[#C59B27]/40 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-white">
              {t.programmes.bottomCta.heading}
            </h2>
            <p className="mt-1.5 text-sm text-slate-200">
              {t.programmes.bottomCta.sub}
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5 shrink-0">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C59B27] hover:bg-[#A8811B] text-[#091B33] font-bold text-xs sm:text-sm transition-colors"
            >
              <span>{t.programmes.bottomCta.btn1}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/curriculum"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-xs sm:text-sm transition-colors"
            >
              <span>{t.programmes.bottomCta.btn2}</span>
              <ArrowRight className="w-4 h-4 text-[#E5B94B]" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
