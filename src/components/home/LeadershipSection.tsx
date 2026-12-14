"use client";

import React from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";

const LEADER_IMAGES = [
  "/Prof.AshuRani.png",
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80",
];

export function LeadershipSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-navy-50/50 border-y border-navy/10 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
            {t.home.leadership.eyebrow}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
            {t.home.leadership.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {t.home.leadership.leaders.map((leader, idx) => (
            <FadeInSection key={leader.role} delay={idx * 0.1}>
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-institutional border border-navy/10 border-t-4 border-t-[#0B1F3A] flex flex-col sm:flex-row gap-6 items-start h-full">
                <div className="flex flex-col items-center shrink-0">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-[#C59B27]/50 ring-2 ring-[#C59B27]/60 ring-offset-2 bg-navy-50 shadow-md">
                    <Image
                      src={LEADER_IMAGES[idx]}
                      alt={leader.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <span className="mt-2.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gold-50 text-[#0B1F3A] border border-[#C59B27]/40">
                    {t.home.leadership.badge}
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-between h-full">
                  <div>
                    <Quote
                      className="w-6 h-6 text-[#C59B27] mb-2 opacity-90"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-slate-700 leading-relaxed italic">
                      “{leader.quote}”
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-serif font-bold text-[#0B1F3A] text-base">
                        {leader.name}
                      </p>
                      <p className="text-xs font-semibold text-[#7A1C1C]">
                        {leader.role}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {leader.affiliation}
                      </p>
                    </div>
                    <p className="font-serif italic text-sm text-[#0B1F3A]/60 select-none shrink-0">
                      — {leader.signature}
                    </p>
                  </div>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
