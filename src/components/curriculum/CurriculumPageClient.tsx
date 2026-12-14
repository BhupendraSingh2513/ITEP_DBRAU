"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  Compass,
  GraduationCap,
  HeartHandshake,
  Layers,
  School,
  Sparkles,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { CurriculumHero } from "@/components/curriculum/CurriculumHero";
import { SemesterExplorer } from "@/components/curriculum/SemesterExplorer";
import { SyllabiHub, SyllabusRecord } from "@/components/curriculum/SyllabiHub";

const PILLAR_ICONS = [
  GraduationCap,
  BookOpen,
  Layers,
  Users,
  Sparkles,
  HeartHandshake,
];

const PILLAR_ACCENTS = [
  "border-t-[#7A1C1C]",
  "border-t-[#0B1F3A]",
  "border-t-[#C59B27]",
  "border-t-[#0B1F3A]",
  "border-t-[#C59B27]",
  "border-t-[#7A1C1C]",
];

const INTERNSHIP_ICONS = [Compass, Award, Users, School];

export function CurriculumPageClient({
  syllabi,
}: {
  syllabi: SyllabusRecord[];
}) {
  const { t } = useLanguage();
  const cur = t.curriculum;

  return (
    <div>
      <CurriculumHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Section A: NEP 2020 Six-Pillar Curricular Architecture */}
        <section className="space-y-8">
          <FadeInSection>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {cur.sixPillars.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                {cur.sixPillars.heading}
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl">
                {cur.sixPillars.sub}
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cur.sixPillars.cards.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i] ?? GraduationCap;
              const accent = PILLAR_ACCENTS[i] ?? "border-t-[#0B1F3A]";
              return (
                <FadeInSection key={pillar.title} delay={i * 0.06}>
                  <div
                    className={`bg-white rounded-2xl p-6 border border-navy/10 border-t-4 ${accent} shadow-card h-full`}
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif font-bold text-lg text-[#0B1F3A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </section>

        {/* Section B: Interactive 8-Semester Course Structure Explorer */}
        <FadeInSection>
          <SemesterExplorer />
        </FadeInSection>

        {/* Section C: School Experience & 16-Week Internship Roadmap */}
        <section className="bg-[#0B1F3A] text-white rounded-3xl p-6 sm:p-10 border-b-4 border-[#C59B27] shadow-institutional">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E5B94B]">
              {cur.internship.eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
              {cur.internship.heading}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-300">
              {cur.internship.sub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {cur.internship.phases.map((m, i) => {
              const Icon = INTERNSHIP_ICONS[i] ?? School;
              return (
                <div
                  key={m.phase}
                  className="bg-white/5 border border-white/15 rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#C59B27] text-[#091B33] text-[11px] font-bold">
                      {m.phase}
                    </span>
                    <Icon
                      className="w-5 h-5 text-[#E5B94B]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-serif font-bold text-base text-white">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section D: Evaluation, Grading & Continuous Assessment */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
              {cur.evaluation.eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
              {cur.evaluation.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-navy/10 border-t-4 border-t-[#C59B27] shadow-card space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-bold text-[#0B1F3A]">
                  {cur.evaluation.ciaTitle}
                </h3>
                <span className="font-serif text-2xl font-black text-[#7A1C1C]">
                  30%
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {cur.evaluation.ciaDesc}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-navy/10 border-t-4 border-t-[#0B1F3A] shadow-card space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-bold text-[#0B1F3A]">
                  {cur.evaluation.eseTitle}
                </h3>
                <span className="font-serif text-2xl font-black text-[#0B1F3A]">
                  70%
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {cur.evaluation.eseDesc}
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A1C1C]">
                <ClipboardCheck className="w-4 h-4" />
                <span>{cur.evaluation.eseTag}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section E: Downloadable Syllabi Hub */}
        <FadeInSection>
          <SyllabiHub syllabi={syllabi} />
        </FadeInSection>

        {/* Section F: Bottom Conversion CTA Strip */}
        <section className="rounded-3xl bg-gradient-to-r from-[#0B1F3A] to-[#7A1C1C] text-white p-8 sm:p-10 border border-[#C59B27]/40 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-white">
              {cur.bottomCta.heading}
            </h2>
            <p className="mt-1.5 text-sm text-slate-200">
              {cur.bottomCta.sub}
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5 shrink-0">
            <Link
              href="/faculty-infrastructure"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C59B27] hover:bg-[#A8811B] text-[#091B33] font-bold text-xs sm:text-sm transition-colors"
            >
              <span>{cur.bottomCta.btn1}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-xs sm:text-sm transition-colors"
            >
              <span>{cur.bottomCta.btn2}</span>
              <ArrowRight className="w-4 h-4 text-[#E5B94B]" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
