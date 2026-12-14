"use client";

import React from "react";
import { Clock, ShieldCheck, School, Landmark } from "lucide-react";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";

const ICONS = [Clock, ShieldCheck, School, Landmark];

export function ProgramSnapshot() {
  const { t } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
          {t.home.snapshot.eyebrow}
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
          {t.home.snapshot.heading}
        </h2>
        <p className="mt-2 text-sm text-slate-600">{t.home.snapshot.sub}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {t.home.snapshot.cards.map((card, i) => {
          const Icon = ICONS[i];
          return (
            <FadeInSection key={card.metric} delay={i * 0.07}>
              <div className="bg-white rounded-2xl p-6 shadow-card border border-navy/10 border-t-4 border-t-[#C59B27] h-full hover:-translate-y-1 transition-transform">
                <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#7A1C1C]">
                  {card.metric}
                </p>
                <h3 className="font-serif text-lg font-bold text-[#0B1F3A] mt-1">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </FadeInSection>
          );
        })}
      </div>
    </section>
  );
}
