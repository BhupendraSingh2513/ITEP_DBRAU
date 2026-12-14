"use client";

import React, { useState } from "react";
import { Calendar, X, Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function AcademicCalendarModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="calendar-modal-title"
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-gold/40 overflow-hidden">
        <div className="bg-navy text-white px-6 py-4 flex items-center justify-between border-b-2 border-gold">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-gold" aria-hidden="true" />
            <h2 id="calendar-modal-title" className="font-serif font-bold text-lg">
              {t.home.calendarModal.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-200"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          {t.home.calendarModal.events.map((sem) => (
            <div
              key={sem.phase}
              className="rounded-xl border border-navy/10 bg-alabaster p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="font-serif font-bold text-navy text-base">
                  {sem.phase}
                </h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gold/15 text-navy border border-gold/30">
                  {sem.period}
                </span>
              </div>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {sem.milestones.map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <span className="text-maroon font-bold">•</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <a
            href="/sample-docs/itep-academic-calendar-2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy-700"
          >
            <Download className="w-4 h-4 text-gold" />
            <span>{t.home.calendarModal.downloadPdf}</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-navy/20 text-navy text-sm font-semibold hover:bg-white"
          >
            {t.home.calendarModal.close}
          </button>
        </div>
      </div>
    </div>
  );
}

export function AcademicCalendarButton({
  className,
}: {
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          className ||
          "inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-transparent hover:bg-[#C59B27]/15 text-[#E5B94B] border border-[#C59B27]/55 backdrop-blur-sm text-sm font-semibold transition-all"
        }
      >
        <Calendar className="w-4 h-4 text-[#E5B94B]" aria-hidden="true" />
        <span>{t.home.hero.ctaCalendar}</span>
      </button>
      <AcademicCalendarModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
