"use client";

import React, { useState } from "react";
import { IndianRupee, Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type StreamOption = "B.A. B.Ed." | "B.Sc. B.Ed." | "B.Com. B.Ed.";

const FEE_CONFIG: Record<
  StreamOption,
  {
    tuition: number;
    library: number;
    lab: number;
    examDev: number;
    caution: number;
  }
> = {
  "B.A. B.Ed.": {
    tuition: 18500,
    library: 1500,
    lab: 2000,
    examDev: 3500,
    caution: 2000,
  },
  "B.Sc. B.Ed.": {
    tuition: 18500,
    library: 1500,
    lab: 3500,
    examDev: 3500,
    caution: 2000,
  },
  "B.Com. B.Ed.": {
    tuition: 18500,
    library: 1500,
    lab: 2000,
    examDev: 3500,
    caution: 2000,
  },
};

export function InteractiveFeeStructure() {
  const { t } = useLanguage();
  const [stream, setStream] = useState<StreamOption>("B.A. B.Ed.");
  const f = FEE_CONFIG[stream];

  const subsequentTotal = f.tuition + f.library + f.lab + f.examDev;
  const sem1Total = subsequentTotal + f.caution;

  const rows = [
    { head: t.admissions.fees.rows[0], amount: f.tuition },
    { head: t.admissions.fees.rows[1], amount: f.library },
    {
      head:
        stream === "B.Sc. B.Ed."
          ? t.admissions.fees.rows[3]
          : t.admissions.fees.rows[2],
      amount: f.lab,
    },
    { head: t.admissions.fees.rows[4], amount: f.examDev },
    { head: t.admissions.fees.rows[5], amount: f.caution },
  ];

  return (
    <section id="fee-structure" className="space-y-6 scroll-mt-24">
      <div id="fees" className="scroll-mt-24" />
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
            {t.admissions.fees.eyebrow}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
            {t.admissions.fees.heading}
          </h2>
        </div>

        <div
          className="inline-flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-navy/10 shadow-sm"
          role="tablist"
          aria-label="Select stream for fee structure"
        >
          {(Object.keys(FEE_CONFIG) as StreamOption[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={stream === key}
              onClick={() => setStream(key)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                stream === key
                  ? "bg-[#0B1F3A] text-[#E5B94B] shadow-sm"
                  : "text-[#0B1F3A] hover:bg-navy-50"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-institutional">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
              <th className="py-4 px-5">
                {t.admissions.fees.colComponent} ({stream})
              </th>
              <th className="py-4 px-5 text-right">
                {t.admissions.fees.colAmount}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {rows.map((r) => (
              <tr key={r.head} className="hover:bg-navy-50/30">
                <td className="py-3.5 px-5">{r.head}</td>
                <td className="py-3.5 px-5 text-right font-semibold text-[#0B1F3A]">
                  ₹{r.amount.toLocaleString("en-IN")}
                </td>
              </tr>
            ))}
            <tr className="bg-gold-50 font-bold text-[#0B1F3A]">
              <td className="py-4 px-5 flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-[#7A1C1C]" />
                <span>{t.admissions.fees.sem1Total}</span>
              </td>
              <td className="py-4 px-5 text-right text-base text-[#7A1C1C]">
                ₹{sem1Total.toLocaleString("en-IN")}
              </td>
            </tr>
            <tr className="bg-navy-50/70 font-bold text-[#0B1F3A]">
              <td className="py-4 px-5">{t.admissions.fees.subsequentTotal}</td>
              <td className="py-4 px-5 text-right text-base text-[#0B1F3A]">
                ₹{subsequentTotal.toLocaleString("en-IN")}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex items-start gap-2.5 p-4 rounded-xl bg-white border border-navy/10 text-xs text-slate-600 leading-relaxed">
        <Info className="w-4 h-4 text-[#7A1C1C] shrink-0 mt-0.5" />
        <p>{t.admissions.fees.note}</p>
      </div>
    </section>
  );
}
