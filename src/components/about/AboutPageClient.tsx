"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Briefcase,
  Building2,
  CheckCircle2,
  Cpu,
  Eye,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Scale,
  School,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { AboutHero } from "@/components/about/AboutHero";
import {
  DisclosuresTable,
  DisclosureItem,
} from "@/components/about/DisclosuresTable";
import { useLanguage } from "@/context/LanguageContext";

const PILLAR_ICONS = [Scale, Sparkles, Cpu, HeartHandshake];
const OUTCOME_ICONS = [School, Building2, Briefcase];

export function AboutPageClient({
  disclosures,
}: {
  disclosures: DisclosureItem[];
}) {
  const { t } = useLanguage();

  return (
    <div>
      <AboutHero />

      {/* 2. What is ITEP? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <FadeInSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {t.about.whatIsItep.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                {t.about.whatIsItep.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {t.about.whatIsItep.p1}
              </p>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {t.about.whatIsItep.p2}
              </p>
            </div>

            <div className="lg:col-span-6 bg-white rounded-2xl border border-navy/10 shadow-institutional overflow-hidden">
              <div className="bg-[#0B1F3A] text-white px-5 py-3.5 border-b-2 border-[#C59B27]">
                <h3 className="font-serif font-bold text-base">
                  {t.about.whatIsItep.compTitle}
                </h3>
              </div>
              <div className="divide-y divide-slate-100">
                {t.about.whatIsItep.compRows.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-4 text-xs sm:text-sm items-center"
                  >
                    <div className="font-bold text-[#0B1F3A]">
                      {row.feature}
                    </div>
                    <div className="flex items-start gap-1.5 text-slate-500">
                      <XCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <span>{row.traditional}</span>
                    </div>
                    <div className="flex items-start gap-1.5 font-semibold text-[#7A1C1C]">
                      <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                      <span>{row.itep}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeInSection>

        {/* Visual 5+3+3+4 School Stage Breakdown */}
        <FadeInSection delay={0.08}>
          <div className="space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {t.about.stages.eyebrow}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1F3A] mt-1">
                {t.about.stages.heading}
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.about.stages.cards.map((item) => (
                <div
                  key={item.stage}
                  className="bg-white rounded-2xl p-5 border border-navy/10 shadow-card border-t-4 border-t-[#7A1C1C]"
                >
                  <span className="text-[11px] font-bold text-[#7A1C1C] uppercase tracking-wide">
                    {item.ages}
                  </span>
                  <h4 className="font-serif font-bold text-lg text-[#0B1F3A] mt-1">
                    {item.stage}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* 3. DBRAU Legacy */}
      <section className="bg-[#0B1F3A] text-white py-16 border-y border-[#C59B27]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <FadeInSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E5B94B]">
                  <Landmark className="w-4 h-4" />
                  <span>{t.about.legacy.eyebrow}</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  {t.about.legacy.heading}
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {t.about.legacy.desc}
                </p>
              </div>
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="bg-white/10 backdrop-blur-md border border-[#C59B27]/40 rounded-2xl p-6 flex items-center gap-4 max-w-md">
                  <div className="w-16 h-16 rounded-full bg-white p-1 shrink-0 flex items-center justify-center overflow-hidden">
                    <Image
                      src="/logo.png"
                      alt="DBRAU Agra Crest"
                      width={60}
                      height={60}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-serif font-bold text-base text-white">
                      {t.about.legacy.deptTitle}
                    </p>
                    <p className="text-xs text-[#E5B94B] font-semibold mt-0.5">
                      {t.about.legacy.deptSub}
                    </p>
                    <p className="text-xs text-slate-300 mt-1">
                      {t.about.legacy.deptBadge}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.about.legacy.milestones.map((m, idx) => (
              <FadeInSection key={m.year} delay={idx * 0.07}>
                <div className="bg-white/5 border border-white/15 rounded-2xl p-5 h-full">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#C59B27] text-[#091B33] text-xs font-bold mb-3">
                    {m.year}
                  </span>
                  <h3 className="font-serif font-bold text-base text-white">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Vision, Mission & Four Core Pedagogical Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <FadeInSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-navy/10 border-t-4 border-t-[#0B1F3A] shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-navy-50 text-[#0B1F3A] flex items-center justify-center">
                  <Eye className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-xl font-bold text-[#0B1F3A]">
                  {t.about.visionMission.visionTitle}
                </h2>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {t.about.visionMission.visionDesc}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-navy/10 border-t-4 border-t-[#7A1C1C] shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-maroon-50 text-[#7A1C1C] flex items-center justify-center">
                  <Target className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-xl font-bold text-[#0B1F3A]">
                  {t.about.visionMission.missionTitle}
                </h2>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {t.about.visionMission.missionDesc}
              </p>
            </div>
          </div>
        </FadeInSection>

        <div>
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
              {t.about.visionMission.pillarsEyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
              {t.about.visionMission.pillarsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.about.visionMission.pillars.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i];
              return (
                <FadeInSection key={pillar.title} delay={i * 0.07}>
                  <div className="bg-white rounded-2xl p-6 border border-navy/10 shadow-card h-full">
                    <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif font-bold text-base text-[#0B1F3A]">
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
        </div>
      </section>

      {/* 5. HOD Academic Note & Graduate Outcomes */}
      <section className="bg-white border-y border-navy/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <FadeInSection>
            <div className="bg-[#F8FAFC] rounded-2xl p-6 sm:p-8 border border-navy/10 border-l-4 border-l-[#C59B27] flex flex-col md:flex-row gap-6 items-center">
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden ring-2 ring-[#C59B27] shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80"
                  alt="Prof. (Dr.) Arvind Kumar Mishra"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7A1C1C]">
                  <Award className="w-4 h-4 text-[#C59B27]" />
                  <span>{t.about.outcomes.hodTag}</span>
                </div>
                <p className="text-sm sm:text-base text-slate-700 italic leading-relaxed">
                  {t.about.outcomes.hodQuote}
                </p>
                <p className="text-xs font-bold text-[#0B1F3A]">
                  {t.about.outcomes.hodName}
                </p>
              </div>
            </div>
          </FadeInSection>

          <div>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {t.about.outcomes.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                {t.about.outcomes.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.about.outcomes.cards.map((out, i) => {
                const Icon = OUTCOME_ICONS[i];
                return (
                  <FadeInSection key={out.title} delay={i * 0.07}>
                    <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-navy/10 shadow-card h-full">
                      <div className="w-10 h-10 rounded-xl bg-[#7A1C1C] text-[#E5B94B] flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif font-bold text-lg text-[#0B1F3A]">
                        {out.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {out.desc}
                      </p>
                    </div>
                  </FadeInSection>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. NCTE Recognition & Mandatory Disclosures */}
      <section
        id="disclosures"
        className="bg-navy-50/70 border-b border-navy/10 py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white rounded-2xl p-6 border border-navy/10 border-l-4 border-l-[#0B1F3A] shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                <BookOpenCheck className="w-4 h-4 text-[#C59B27]" />
                <span>{t.about.disclosures.eyebrow}</span>
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                {t.about.disclosures.heading}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
                {t.about.disclosures.desc}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B1F3A] text-[#E5B94B] text-xs font-bold shrink-0">
              <GraduationCap className="w-4 h-4" />
              <span>{t.about.disclosures.badge}</span>
            </span>
          </div>

          <DisclosuresTable items={disclosures} />
        </div>
      </section>

      {/* 7. Bottom Navigation & Conversion CTA Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-3xl bg-gradient-to-r from-[#0B1F3A] to-[#7A1C1C] text-white p-8 sm:p-10 border border-[#C59B27]/40 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-white">
              {t.about.bottomCta.heading}
            </h2>
            <p className="mt-1.5 text-sm text-slate-200">
              {t.about.bottomCta.sub}
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5 shrink-0">
            <Link
              href="/programmes"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C59B27] hover:bg-[#A8811B] text-[#091B33] font-bold text-xs sm:text-sm transition-colors"
            >
              <span>{t.about.bottomCta.btn1}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-xs sm:text-sm transition-colors"
            >
              <span>{t.about.bottomCta.btn2}</span>
              <ArrowRight className="w-4 h-4 text-[#E5B94B]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
