"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  FlaskConical,
  MonitorSmartphone,
  BrainCircuit,
  Palette,
  HeartPulse,
  Library,
} from "lucide-react";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";

const LAB_META = [
  {
    icon: FlaskConical,
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: MonitorSmartphone,
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: BrainCircuit,
    image:
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Palette,
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: HeartPulse,
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Library,
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
  },
];

export function InfrastructurePreview() {
  const { t } = useLanguage();

  return (
    <section className="bg-white border-y border-navy/10 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#7A1C1C]">
              {t.home.infraPreview.eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
              {t.home.infraPreview.heading}
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              {t.home.infraPreview.sub}
            </p>
          </div>
          <Link
            href="/faculty-infrastructure"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#173C6B] text-white text-xs sm:text-sm font-semibold shrink-0 transition-colors"
          >
            <span>{t.home.infraPreview.ctaBtn}</span>
            <ArrowRight className="w-4 h-4 text-[#E5B94B]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.home.infraPreview.labs.map((lab, i) => {
            const meta = LAB_META[i];
            const Icon = meta.icon;
            return (
              <FadeInSection key={lab.title} delay={i * 0.06}>
                <div className="group bg-[#F8FAFC] rounded-2xl border border-navy/10 shadow-card overflow-hidden hover:-translate-y-1 transition-transform">
                  <div className="relative h-48 w-full bg-navy-50 overflow-hidden">
                    <Image
                      src={meta.image}
                      alt={lab.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/70 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 w-9 h-9 rounded-lg bg-[#0B1F3A]/90 text-[#E5B94B] border border-[#C59B27]/50 flex items-center justify-center">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif font-bold text-base text-[#0B1F3A]">
                      {lab.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">{lab.caption}</p>
                  </div>
                </div>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
