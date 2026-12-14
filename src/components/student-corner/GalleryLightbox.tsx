"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Calendar, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translateCategory, formatDateLocale } from "@/lib/translations";

export interface GalleryRecord {
  _id: string;
  title: string;
  category: "Workshops" | "Micro-Teaching" | "School Visits" | "Cultural";
  date: string;
  imageUrl: string;
  caption: string;
}

const CATEGORIES = [
  "All Moments",
  "Workshops",
  "Micro-Teaching",
  "School Visits",
  "Cultural",
] as const;

export function GalleryLightbox({ items }: { items: GalleryRecord[] }) {
  const { lang } = useLanguage();
  const [category, setCategory] = useState<string>("All Moments");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (category === "All Moments") return items;
    return items.filter((i) => i.category === category);
  }, [items, category]);

  const active = activeIdx !== null ? filtered[activeIdx] : null;

  const goPrev = () => {
    if (activeIdx === null || filtered.length === 0) return;
    setActiveIdx((activeIdx - 1 + filtered.length) % filtered.length);
  };

  const goNext = () => {
    if (activeIdx === null || filtered.length === 0) return;
    setActiveIdx((activeIdx + 1) % filtered.length);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              setActiveIdx(null);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              category === cat
                ? "bg-[#0B1F3A] text-[#E5B94B] shadow-sm"
                : "bg-white text-[#0B1F3A] border border-navy/15 hover:bg-navy-50"
            }`}
          >
            {cat === "All Moments"
              ? lang === "hi"
                ? "सभी झलकियाँ"
                : "All Moments"
              : translateCategory(cat, lang)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((item, idx) => (
          <button
            key={item._id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className="group text-left bg-white rounded-2xl border border-navy/10 shadow-card overflow-hidden hover:-translate-y-1 transition-transform"
          >
            <div className="relative h-48 w-full bg-navy-50 overflow-hidden">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#0B1F3A]/90 border border-[#C59B27]/50 text-[#E5B94B] text-[10px] font-bold uppercase">
                {translateCategory(item.category, lang)}
              </span>
            </div>
            <div className="p-4">
              <h3 className="font-serif font-bold text-sm text-[#0B1F3A] line-clamp-1">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal with Prev/Next Navigation */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/85 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveIdx(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#C59B27]/50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-72 sm:h-96 w-full bg-[#0B1F3A]">
              <Image
                src={active.imageUrl}
                alt={active.title}
                fill
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-[#0B1F3A]/85 text-white hover:bg-[#7A1C1C]"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#0B1F3A]/80 text-white hover:bg-[#7A1C1C] transition-colors"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#0B1F3A]/80 text-white hover:bg-[#7A1C1C] transition-colors"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="px-3 py-0.5 rounded-full bg-maroon-50 text-[#7A1C1C] text-xs font-bold">
                  {translateCategory(active.category, lang)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDateLocale(active.date, lang)}
                </span>
              </div>
              <h3 className="font-serif font-bold text-xl text-[#0B1F3A]">
                {active.title}
              </h3>
              <p className="mt-2 text-sm text-slate-700">{active.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
