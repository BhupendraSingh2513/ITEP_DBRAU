"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  ExternalLink,
  FileSpreadsheet,
  GraduationCap,
  HeartHandshake,
  IdCard,
  Landmark,
  Lightbulb,
  Mic,
  PhoneCall,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { StudentCornerHero } from "@/components/student-corner/StudentCornerHero";
import {
  NoticeBoard,
  NoticeRecord,
} from "@/components/student-corner/NoticeBoard";
import { GrievanceForm } from "@/components/student-corner/GrievanceForm";
import {
  GalleryLightbox,
  GalleryRecord,
} from "@/components/student-corner/GalleryLightbox";

const EXAM_ICONS = [FileSpreadsheet, IdCard, Award];
const EXAM_HREFS = [
  "https://dbrau.ac.in",
  "https://dbrau.ac.in",
  "https://dbrau.ac.in",
];

const SCHOLARSHIP_ICONS = [Landmark, GraduationCap, BookOpen];
const SCHOLARSHIP_HREFS = [
  "https://scholarship.up.gov.in/",
  "https://scholarships.gov.in/",
  "https://www.abc.gov.in/",
];

const CLUB_ICONS = [Lightbulb, Mic, HeartHandshake, Sparkles];

export function StudentCornerPageClient({
  notices,
  gallery,
}: {
  notices: NoticeRecord[];
  gallery: GalleryRecord[];
}) {
  const { t } = useLanguage();
  const sc = t.studentCorner;

  return (
    <div>
      <StudentCornerHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Section A: Filterable Official Notice & Circular Archive */}
        <section id="notice-board" className="space-y-6 scroll-mt-24">
          <FadeInSection>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {sc.noticesSection.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                {sc.noticesSection.heading}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
                {sc.noticesSection.sub}
              </p>
            </div>
          </FadeInSection>

          <NoticeBoard notices={notices} />
        </section>

        {/* Section B: Examination, Admit Cards, Results & Scholarship Portals */}
        <section id="exam-results" className="space-y-8 scroll-mt-24">
          <FadeInSection>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {sc.portalsSection.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                {sc.portalsSection.heading}
              </h2>
            </div>
          </FadeInSection>

          {/* Row 1: DBRAU Examination & Academic Portals */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              {sc.portalsSection.row1Title}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {sc.portalsSection.examPortals.map((item, i) => {
                const Icon = EXAM_ICONS[i] ?? FileSpreadsheet;
                const href = EXAM_HREFS[i] ?? "https://dbrau.ac.in";
                return (
                  <a
                    key={item.title}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white rounded-2xl p-6 border border-navy/10 border-t-4 border-t-[#0B1F3A] shadow-card hover:border-[#C59B27] transition-all flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif font-bold text-base text-[#0B1F3A] group-hover:text-[#7A1C1C] transition-colors">
                          {item.title}
                        </h3>
                        <ExternalLink className="w-4 h-4 text-[#7A1C1C] shrink-0" />
                      </div>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Row 2: Financial Aid, Scholarships & Student Portals */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#7A1C1C]">
              {sc.portalsSection.row2Title}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {sc.portalsSection.scholarshipPortals.map((item, i) => {
                const Icon = SCHOLARSHIP_ICONS[i] ?? Landmark;
                const href = SCHOLARSHIP_HREFS[i] ?? "https://scholarships.gov.in/";
                return (
                  <a
                    key={item.title}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white rounded-2xl p-6 border border-navy/10 border-t-4 border-t-[#C59B27] shadow-card hover:border-[#7A1C1C] transition-all flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#7A1C1C] text-[#E5B94B] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif font-bold text-base text-[#0B1F3A] group-hover:text-[#7A1C1C] transition-colors">
                          {item.title}
                        </h3>
                        <ExternalLink className="w-4 h-4 text-[#7A1C1C] shrink-0" />
                      </div>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section C: Anti-Ragging Cell & Online Grievance Redressal */}
        <section
          id="grievance-redressal"
          className="pt-8 border-t border-navy/10 space-y-8 scroll-mt-24"
        >
          <div id="grievance" className="scroll-mt-24" />
          <FadeInSection>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {sc.grievanceSection.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                {sc.grievanceSection.heading}
              </h2>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column (5 Cols) — Committee & 24x7 Helpline */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#0B1F3A] text-white rounded-2xl p-6 border-b-4 border-[#C59B27] shadow-institutional space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A1C1C] text-[#E5B94B] text-xs font-bold uppercase">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{sc.grievanceSection.helplineTitle}</span>
                </div>
                <p className="font-serif text-2xl font-bold text-[#E5B94B]">
                  1800-180-5522
                </p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Email:{" "}
                  <a
                    href="mailto:helpline@antiragging.in"
                    className="text-white underline"
                  >
                    helpline@antiragging.in
                  </a>{" "}
                  | {sc.grievanceSection.helplineNote}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-navy/10 shadow-card overflow-hidden">
                <div className="bg-navy-50 px-4 py-3 border-b border-navy/10">
                  <h3 className="font-serif font-bold text-sm text-[#0B1F3A]">
                    {sc.grievanceSection.committeeTitle}
                  </h3>
                </div>
                <div className="divide-y divide-slate-100">
                  {sc.grievanceSection.committee.map((m) => (
                    <div key={m.name} className="p-4 text-xs space-y-0.5">
                      <p className="font-bold text-[#0B1F3A] flex items-center gap-1.5">
                        <ShieldAlert className="w-3.5 h-3.5 text-[#7A1C1C] shrink-0" />
                        <span>{m.name}</span>
                      </p>
                      <p className="text-slate-600 pl-5">{m.role}</p>
                      <p className="text-[#7A1C1C] font-medium pl-5">
                        {m.contact}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column (7 Cols) — Interactive Form & Ticket Tracker */}
            <div className="lg:col-span-7">
              <GrievanceForm />
            </div>
          </div>
        </section>

        {/* Section D: Campus Life, Micro-Teaching & Event Gallery */}
        <section
          id="campus-gallery"
          className="pt-8 border-t border-navy/10 space-y-6 scroll-mt-24"
        >
          <div id="gallery" className="scroll-mt-24" />
          <FadeInSection>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {sc.gallerySection.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                {sc.gallerySection.heading}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
                {sc.gallerySection.sub}
              </p>
            </div>
          </FadeInSection>

          <GalleryLightbox items={gallery} />
        </section>

        {/* Section E: Student Clubs, Co-Curricular Societies & Bottom Banner */}
        <section className="space-y-10 pt-8 border-t border-navy/10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
              {sc.clubsSection.eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
              {sc.clubsSection.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sc.clubsSection.clubs.map((club, i) => {
              const Icon = CLUB_ICONS[i] ?? Lightbulb;
              return (
                <FadeInSection key={club.title} delay={i * 0.06}>
                  <div className="bg-white rounded-2xl p-6 border border-navy/10 border-t-4 border-t-[#C59B27] shadow-card h-full">
                    <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif font-bold text-base text-[#0B1F3A]">
                      {club.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {club.desc}
                    </p>
                  </div>
                </FadeInSection>
              );
            })}
          </div>

          {/* Bottom Conversion Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-[#0B1F3A] to-[#7A1C1C] text-white p-8 sm:p-10 border border-[#C59B27]/40 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-white">
                {sc.bottomCta.heading}
              </h2>
              <p className="mt-1.5 text-sm text-slate-200">{sc.bottomCta.sub}</p>
            </div>
            <div className="flex flex-wrap gap-3.5 shrink-0">
              <Link
                href="/curriculum"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C59B27] hover:bg-[#A8811B] text-[#091B33] font-bold text-xs sm:text-sm transition-colors"
              >
                <span>{sc.bottomCta.btn1}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-xs sm:text-sm transition-colors"
              >
                <span>{sc.bottomCta.btn2}</span>
                <ArrowRight className="w-4 h-4 text-[#E5B94B]" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
