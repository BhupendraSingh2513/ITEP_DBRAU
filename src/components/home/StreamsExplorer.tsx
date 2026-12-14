"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Briefcase,
  Clock,
  GraduationCap,
} from "lucide-react";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";

const STREAM_META = [
  {
    icon: BookOpen,
    accent: "border-t-[#7A1C1C]",
    badgeClass: "bg-maroon-50 text-[#7A1C1C] border-[#7A1C1C]/20",
  },
  {
    icon: FlaskConical,
    accent: "border-t-[#0B1F3A]",
    badgeClass: "bg-navy-50 text-[#0B1F3A] border-[#0B1F3A]/20",
  },
  {
    icon: Briefcase,
    accent: "border-t-[#C59B27]",
    badgeClass: "bg-gold-50 text-[#0B1F3A] border-[#C59B27]/40",
  },
];

export function StreamsExplorer() {
  const { t } = useLanguage();

  return (
    <section className="bg-white border-y border-navy/10 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
            {t.home.streams.eyebrow}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
            {t.home.streams.heading}
          </h2>
          <p className="mt-2 text-sm text-slate-600">{t.home.streams.sub}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {t.home.streams.cards.map((stream, i) => {
            const meta = STREAM_META[i];
            const Icon = meta.icon;
            return (
              <FadeInSection key={stream.code} delay={i * 0.08}>
                <div
                  className={`bg-[#F8FAFC] rounded-2xl p-6 sm:p-7 border border-navy/10 border-t-4 ${meta.accent} shadow-card h-full flex flex-col justify-between hover:-translate-y-1 transition-transform`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${meta.badgeClass}`}
                      >
                        {stream.eligibleStream}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-[#0B1F3A]">
                      {stream.code}
                    </h3>
                    <p className="text-xs font-semibold text-[#7A1C1C] mt-0.5 mb-4">
                      {stream.title}
                    </p>

                    <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 border-t border-navy/10 pt-4">
                      <div className="flex items-start gap-2">
                        <GraduationCap className="w-4 h-4 text-[#0B1F3A] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-[#0B1F3A]">
                            {t.home.streams.nepStageLabel}
                          </strong>{" "}
                          {stream.stageSpecialization}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Clock className="w-4 h-4 text-[#0B1F3A] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-[#0B1F3A]">
                            {t.home.streams.durationLabel}
                          </strong>{" "}
                          {stream.duration}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 pt-1 leading-relaxed">
                        <strong className="text-[#0B1F3A]">
                          {t.home.streams.subjectsLabel}
                        </strong>{" "}
                        {stream.subjects}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-navy/10 space-y-2">
                    <Link
                      href="/admissions"
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#173C6B] text-white text-xs font-semibold transition-colors"
                    >
                      <span>{t.home.streams.ctaEligibility}</span>
                      <ArrowRight className="w-4 h-4 text-[#E5B94B]" />
                    </Link>
                    <Link
                      href="/curriculum"
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white hover:bg-navy-50 text-[#0B1F3A] border border-navy/15 text-xs font-semibold transition-colors"
                    >
                      <span>{t.home.streams.ctaSyllabus}</span>
                      <ArrowRight className="w-4 h-4 text-[#7A1C1C]" />
                    </Link>
                  </div>
                </div>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
