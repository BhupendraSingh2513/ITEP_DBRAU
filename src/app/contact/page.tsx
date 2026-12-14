"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bus,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Plane,
  School,
  TrainFront,
  UserCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactAddressStrip } from "@/components/contact/ContactAddressStrip";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { ContactFaqAccordion } from "@/components/contact/ContactFaqAccordion";

const DESK_ICONS = [GraduationCap, UserCheck, School, FileCheck2];
const TRANSIT_ICONS = [TrainFront, Bus, Plane];

export default function ContactPage() {
  const { t } = useLanguage();
  const c = t.contact;

  return (
    <div>
      <ContactHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Section A: 4-Card Direct Communication & Campus Address Strip */}
        <FadeInSection>
          <ContactAddressStrip />
        </FadeInSection>

        {/* Section B: Interactive Inquiry Form + Department Desk Directory */}
        <section
          id="inquiry-form"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24"
        >
          <div className="lg:col-span-7">
            <InquiryForm />
          </div>

          {/* Right Column (5 Cols) — Key Departmental Desks */}
          <div className="lg:col-span-5 bg-[#0B1F3A] text-white rounded-2xl p-6 sm:p-7 border-b-4 border-[#C59B27] shadow-institutional space-y-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#E5B94B]">
                {c.desks.eyebrow}
              </span>
              <h2 className="font-serif text-xl font-bold text-white mt-1">
                {c.desks.heading}
              </h2>
              <p className="text-xs text-slate-300 mt-1">{c.desks.sub}</p>
            </div>

            <div className="space-y-3">
              {c.desks.items.map((item, i) => {
                const Icon = DESK_ICONS[i] ?? GraduationCap;
                return (
                  <div
                    key={item.desk}
                    className="p-4 rounded-xl bg-white/5 border border-white/15 space-y-1"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className="w-4 h-4 text-[#E5B94B] shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="font-serif font-bold text-sm text-white">
                        {item.desk}
                      </h3>
                    </div>
                    <p className="text-xs font-semibold text-[#E5B94B] pl-6">
                      {item.officer}
                    </p>
                    <p className="text-xs text-slate-300 pl-6 leading-relaxed">
                      {item.scope}
                    </p>
                    <a
                      href={`mailto:${item.contact}`}
                      className="inline-block pl-6 text-[11px] font-semibold text-amber-200 hover:underline pt-0.5"
                    >
                      {item.contact}
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section C: Interactive Embedded Campus Map & Agra Transit Guide */}
        <section id="campus-map" className="space-y-8 scroll-mt-24">
          <FadeInSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
                  {c.mapTransit.eyebrow}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                  {c.mapTransit.heading}
                </h2>
              </div>
              <a
                href="https://maps.google.com/?q=Dr.+Bhimrao+Ambedkar+University+Paliwal+Park+Agra"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#173C6B] text-white text-xs sm:text-sm font-semibold shrink-0 transition-colors"
              >
                <span>{c.mapTransit.mapsBtn}</span>
                <ExternalLink className="w-4 h-4 text-[#E5B94B]" />
              </a>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-navy/15 shadow-institutional bg-white min-h-[340px]">
              <iframe
                title="Dr. Bhimrao Ambedkar University Paliwal Park Campus Agra Map"
                src="https://www.google.com/maps?q=Dr.+Bhimrao+Ambedkar+University+Paliwal+Park+Agra&output=embed"
                className="w-full h-full min-h-[340px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              {c.mapTransit.transit.map((tr, i) => {
                const Icon = TRANSIT_ICONS[i] ?? TrainFront;
                return (
                  <div
                    key={tr.mode}
                    className="bg-white rounded-2xl p-5 border border-navy/10 border-l-4 border-l-[#C59B27] shadow-card flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-serif font-bold text-base text-[#0B1F3A]">
                          {tr.mode}
                        </h3>
                        <span className="px-2 py-0.5 rounded-full bg-gold-50 text-[#7A1C1C] text-[10px] font-bold">
                          {tr.distance}
                        </span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {tr.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section D: Pre-Visit FAQ & Bottom Conversion Banner */}
        <ContactFaqAccordion />

        <section className="rounded-3xl bg-gradient-to-r from-[#0B1F3A] to-[#7A1C1C] text-white p-8 sm:p-10 border border-[#C59B27]/40 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-white">
              {c.bottomCta.heading}
            </h2>
            <p className="mt-1.5 text-sm text-slate-200">{c.bottomCta.sub}</p>
          </div>
          <div className="flex flex-wrap gap-3.5 shrink-0">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C59B27] hover:bg-[#A8811B] text-[#091B33] font-bold text-xs sm:text-sm transition-colors"
            >
              <span>{c.bottomCta.btn1}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about#disclosures"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-xs sm:text-sm transition-colors"
            >
              <span>{c.bottomCta.btn2}</span>
              <ArrowRight className="w-4 h-4 text-[#E5B94B]" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
