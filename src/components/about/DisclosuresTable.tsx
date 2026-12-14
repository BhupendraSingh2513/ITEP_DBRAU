"use client";

import React, { useMemo, useState } from "react";
import { FileCheck2, Search, ExternalLink, Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatDateLocale, translateCategory } from "@/lib/translations";

export interface DisclosureItem {
  _id: string;
  title: string;
  category:
    | "NCTE Recognition"
    | "Faculty Affidavit"
    | "Land & Building"
    | "Financial Audit";
  referenceNo: string;
  issueDate: string;
  pdfUrl: string;
}

const CATEGORIES = [
  "All",
  "NCTE Recognition",
  "Faculty Affidavit",
  "Land & Building",
  "Financial Audit",
] as const;

export function DisclosuresTable({ items }: { items: DisclosureItem[] }) {
  const { lang, t } = useLanguage();
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchCat = category === "All" || item.category === category;
      const matchQ =
        !query.trim() ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.referenceNo.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQ;
    });
  }, [items, category, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                category === cat
                  ? "bg-navy text-white"
                  : "bg-white text-navy border border-navy/15 hover:bg-navy-50"
              }`}
            >
              {translateCategory(cat, lang)}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.about.disclosures.searchPlaceholder}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-navy/15 bg-white text-sm text-navy focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-navy/10 bg-white shadow-card">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-navy text-white text-xs uppercase tracking-wider">
              <th className="py-3.5 px-4 font-semibold">
                {t.about.disclosures.colTitle}
              </th>
              <th className="py-3.5 px-4 font-semibold">
                {t.about.disclosures.colCategory}
              </th>
              <th className="py-3.5 px-4 font-semibold">
                {t.about.disclosures.colRef}
              </th>
              <th className="py-3.5 px-4 font-semibold">
                {t.about.disclosures.colDate}
              </th>
              <th className="py-3.5 px-4 font-semibold text-right">
                {t.about.disclosures.colPdf}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-10 text-center text-slate-500">
                  {t.about.disclosures.empty}
                </td>
              </tr>
            ) : (
              filtered.map((item) => (
                <tr key={item._id} className="hover:bg-navy-50/40">
                  <td className="py-3.5 px-4 font-medium text-navy">
                    <div className="flex items-start gap-2.5">
                      <FileCheck2
                        className="w-4 h-4 text-maroon shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gold/15 text-navy border border-gold/30">
                      {translateCategory(item.category, lang)}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-600">
                    {item.referenceNo}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                    {formatDateLocale(item.issueDate, lang)}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-maroon text-white text-xs font-semibold hover:bg-maroon-900 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-gold" />
                      <span>{t.about.disclosures.viewPdf}</span>
                      <ExternalLink className="w-3 h-3 opacity-80" />
                    </a>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
