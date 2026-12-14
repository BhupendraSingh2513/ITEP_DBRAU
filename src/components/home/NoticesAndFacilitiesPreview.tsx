"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Clock,
  Download,
  FileCheck2,
  FileText,
  GraduationCap,
  IndianRupee,
  Mail,
  PhoneCall,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatDateLocale, translateCategory } from "@/lib/translations";

export interface NoticePreview {
  _id: string;
  title: string;
  category: string;
  date: string;
  isNew?: boolean;
  pdfUrl?: string;
}

const RESOURCE_META = [
  {
    icon: FileCheck2,
    href: "/about#disclosures",
    external: false,
  },
  {
    icon: GraduationCap,
    href: "/student-corner",
    external: false,
  },
  {
    icon: IndianRupee,
    href: "/admissions#fees",
    external: false,
  },
  {
    icon: Download,
    href: "/sample-docs/itep-dbrau-brochure-2026.pdf",
    external: true,
  },
];

export function NoticesAndFacilitiesPreview({
  notices,
}: {
  notices: NoticePreview[];
}) {
  const { lang, t } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 shadow-card border border-navy/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-6 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#7A1C1C] text-white flex items-center justify-center shrink-0">
                  <Bell className="w-5 h-5 text-[#E5B94B]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#0B1F3A]">
                    {t.home.noticesDesk.heading}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {t.home.noticesDesk.sub}
                  </p>
                </div>
              </div>
              <Link
                href="/student-corner"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#7A1C1C] hover:underline shrink-0"
              >
                <span>{t.home.noticesDesk.viewAll}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {notices.map((notice) => (
                <div
                  key={notice._id}
                  className="py-3.5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-navy-50 text-[#0B1F3A]">
                        {translateCategory(notice.category, lang)}
                      </span>
                      <span className="text-xs text-slate-500">
                        {formatDateLocale(notice.date, lang)}
                      </span>
                      {notice.isNew && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#7A1C1C] text-white animate-pulse">
                          {t.home.noticesDesk.newBadge}
                        </span>
                      )}
                    </div>
                    <Link
                      href="/student-corner"
                      className="block text-sm font-semibold text-[#0B1F3A] hover:text-[#7A1C1C] transition-colors leading-snug"
                    >
                      {notice.title}
                    </Link>
                  </div>
                  {notice.pdfUrl && (
                    <a
                      href={notice.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg border border-navy/15 text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white transition-colors shrink-0"
                      title="View / Download Notice PDF"
                      aria-label={`Download PDF for ${notice.title}`}
                    >
                      <FileText className="w-4 h-4" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex justify-end">
            <Link
              href="/student-corner"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F3A] hover:text-[#7A1C1C]"
            >
              <span>{t.home.noticesDesk.archiveLink}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Column (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-[#0B1F3A] text-white rounded-2xl p-6 shadow-institutional border-b-4 border-[#C59B27]">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#E5B94B]">
              {t.home.noticesDesk.deskEyebrow}
            </span>
            <h2 className="font-serif text-xl font-bold text-white mt-1 mb-4">
              {t.home.noticesDesk.deskHeading}
            </h2>

            <div className="space-y-3">
              {t.home.noticesDesk.resources.map((res, idx) => {
                const meta = RESOURCE_META[idx];
                const Icon = meta.icon;
                const inner = (
                  <>
                    <div className="w-9 h-9 rounded-lg bg-[#C59B27]/20 text-[#E5B94B] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#E5B94B] transition-colors">
                        {res.title}
                      </p>
                      <p className="text-[11px] text-slate-300 mt-0.5">
                        {res.sub}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#E5B94B] shrink-0 opacity-75 group-hover:translate-x-0.5 transition-transform" />
                  </>
                );

                return meta.external ? (
                  <a
                    key={res.title}
                    href={meta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                  >
                    {inner}
                  </a>
                ) : (
                  <Link
                    key={res.title}
                    href={meta.href}
                    className="group flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                  >
                    {inner}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-navy/10 border-l-4 border-l-[#7A1C1C] shadow-card space-y-3">
            <div className="flex items-center gap-2 text-[#7A1C1C] font-bold text-xs uppercase tracking-wider">
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>{t.home.noticesDesk.helpdeskTag}</span>
            </div>
            <h3 className="font-serif text-lg font-bold text-[#0B1F3A]">
              {t.home.noticesDesk.helpdeskTitle}
            </h3>
            <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#7A1C1C] shrink-0" />
                <a
                  href="mailto:itep@dbrau.ac.in"
                  className="font-semibold text-[#0B1F3A] hover:text-[#7A1C1C]"
                >
                  itep@dbrau.ac.in
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C59B27] shrink-0" />
                <span>{t.home.noticesDesk.helpdeskHours}</span>
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A1C1C] hover:underline pt-1"
            >
              <span>{t.home.noticesDesk.helpdeskLink}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
