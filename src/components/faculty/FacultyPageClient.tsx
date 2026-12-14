"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BrainCircuit,
  Building,
  FlaskConical,
  HeartPulse,
  Library,
  Microscope,
  MonitorSmartphone,
  Palette,
  School,
  ShieldCheck,
  Users,
  Video,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { FacultyHero } from "@/components/faculty/FacultyHero";
import {
  FacultyDirectory,
  FacultyRecord,
} from "@/components/faculty/FacultyDirectory";

const MENTORSHIP_ICONS = [Users, Video, Microscope];

const FACILITY_ICONS = [
  FlaskConical,
  MonitorSmartphone,
  BrainCircuit,
  Palette,
  HeartPulse,
  Library,
];

const FACILITY_IMAGES = [
  "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
];

const ECOSYSTEM_ICONS = [Building, ShieldCheck, School];

export function FacultyPageClient({
  faculty,
}: {
  faculty: FacultyRecord[];
}) {
  const { t } = useLanguage();
  const f = t.faculty;

  return (
    <div>
      <FacultyHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Section A: Academic Leadership & Department Mentorship Philosophy */}
        <section className="space-y-8">
          <FadeInSection>
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-navy/10 border-l-4 border-l-[#C59B27] shadow-institutional flex flex-col md:flex-row gap-6 items-center">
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
                  <span>{f.mentorship.tag}</span>
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                  {f.mentorship.heading}
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {f.mentorship.descPre}{" "}
                  <strong>{f.mentorship.descBold}</strong>
                  {f.mentorship.descPost}
                </p>
              </div>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {f.mentorship.pillars.map((pillar, i) => {
              const Icon = MENTORSHIP_ICONS[i] ?? Users;
              return (
                <FadeInSection key={pillar.title} delay={i * 0.07}>
                  <div className="bg-white rounded-2xl p-6 border border-navy/10 border-t-4 border-t-[#0B1F3A] shadow-card h-full">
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

        {/* Section B: Interactive Faculty Directory */}
        <section id="faculty-directory" className="space-y-6 scroll-mt-24">
          <FadeInSection>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {f.directory.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                {f.directory.heading}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
                {f.directory.sub}
              </p>
            </div>
          </FadeInSection>

          <FacultyDirectory faculty={faculty} />
        </section>

        {/* Section C: NCTE-Compliant Campus & Pedagogy Infrastructure Tour */}
        <section
          id="campus-facilities"
          className="pt-8 border-t border-navy/10 space-y-8 scroll-mt-24"
        >
          <FadeInSection>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                {f.facilities.eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                {f.facilities.heading}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
                {f.facilities.sub}
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {f.facilities.cards.map((fac, i) => {
              const Icon = FACILITY_ICONS[i] ?? FlaskConical;
              const img = FACILITY_IMAGES[i] ?? FACILITY_IMAGES[0];
              return (
                <FadeInSection key={fac.title} delay={i * 0.06}>
                  <div className="group bg-white rounded-2xl border border-navy/10 shadow-card overflow-hidden flex flex-col h-full hover:-translate-y-1 transition-transform">
                    <div className="relative h-48 w-full bg-navy-50 overflow-hidden">
                      <Image
                        src={img}
                        alt={fac.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/80 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-[#0B1F3A]/90 border border-[#C59B27]/50 text-[#E5B94B] text-[10px] font-bold uppercase tracking-wide">
                        {fac.specs}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-start gap-3 mb-2.5">
                        <div className="w-9 h-9 rounded-xl bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-serif font-bold text-base text-[#0B1F3A] leading-snug">
                            {fac.title}
                          </h3>
                          <p className="text-[11px] font-semibold text-[#7A1C1C]">
                            {fac.subtitle}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {fac.desc}
                      </p>
                    </div>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </section>

        {/* Section D: Micro-Teaching Labs & Student Support Ecosystem */}
        <section className="bg-[#0B1F3A] text-white rounded-3xl p-6 sm:p-10 border-b-4 border-[#C59B27] shadow-institutional space-y-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E5B94B]">
              {f.ecosystem.eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
              {f.ecosystem.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {f.ecosystem.cards.map((item, i) => {
              const Icon = ECOSYSTEM_ICONS[i] ?? Building;
              return (
                <div
                  key={item.title}
                  className="bg-white/5 border border-white/15 rounded-2xl p-6"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#C59B27]/20 text-[#E5B94B] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section E: Campus Visit & Bottom Conversion Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-[#0B1F3A] to-[#7A1C1C] text-white p-8 sm:p-10 border border-[#C59B27]/40 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-white">
              {f.bottomCta.heading}
            </h2>
            <p className="mt-1.5 text-sm text-slate-200">{f.bottomCta.sub}</p>
          </div>
          <div className="flex flex-wrap gap-3.5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C59B27] hover:bg-[#A8811B] text-[#091B33] font-bold text-xs sm:text-sm transition-colors"
            >
              <span>{f.bottomCta.btn1}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/curriculum"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-xs sm:text-sm transition-colors"
            >
              <span>{f.bottomCta.btn2}</span>
              <ArrowRight className="w-4 h-4 text-[#E5B94B]" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
