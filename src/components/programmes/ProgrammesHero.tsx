"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ChevronRight,
  GraduationCap,
  Home,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ProgrammesHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#0B1F3A] text-white border-b border-[#C59B27]/30">
      <Image
        src="/home_hero.png"
        alt="DBRAU Agra Department of Education Academic Campus"
        fill
        priority
        className="object-cover object-center opacity-35"
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(108deg, rgba(11,31,58,0.97) 0%, rgba(11,31,58,0.90) 55%, rgba(11,31,58,0.62) 100%)",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div
        className="absolute -right-16 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full pointer-events-none blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(197, 155, 39, 0.14) 0%, rgba(197, 155, 39, 0) 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-5">
            <motion.nav
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-xs tracking-wider uppercase text-slate-300"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 hover:text-[#E5B94B] transition-colors"
              >
                <Home className="w-3.5 h-3.5 text-[#E5B94B]" aria-hidden="true" />
                <span>{t.programmes.hero.breadcrumbHome}</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#C59B27]" aria-hidden="true" />
              <span className="text-[#E5B94B] font-semibold">
                {t.programmes.hero.breadcrumbCurrent}
              </span>
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#C59B27]/45 text-[11px] sm:text-xs font-semibold tracking-wider text-amber-100">
                <ShieldCheck
                  className="w-4 h-4 text-[#E5B94B] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.programmes.hero.eyebrow}</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.2]"
            >
              {t.programmes.hero.headlinePre}{" "}
              <span className="text-[#E5B94B]">
                {t.programmes.hero.headlineHighlight}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: "easeOut" }}
              className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed"
            >
              {t.programmes.hero.subPre}{" "}
              <strong className="text-white font-semibold">
                {t.programmes.hero.subBold}
              </strong>{" "}
              {t.programmes.hero.subPost}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
              className="pt-1 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#comparison-matrix"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#7A1C1C] to-[#991B1B] text-white font-bold text-xs sm:text-sm border border-[#C59B27]/60 shadow-[0_0_20px_rgba(197,155,39,0.2)] hover:-translate-y-0.5 transition-all"
              >
                <span>{t.programmes.hero.ctaPrimary}</span>
                <ArrowDown className="w-4 h-4 text-[#E5B94B]" aria-hidden="true" />
              </a>

              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-xs sm:text-sm transition-all"
              >
                <span>{t.programmes.hero.ctaSecondary}</span>
                <ArrowRight className="w-4 h-4 text-[#E5B94B]" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="bg-white/[0.07] backdrop-blur-xl border border-[#C59B27]/40 rounded-2xl p-6 sm:p-7 shadow-2xl space-y-5">
              <div className="flex items-center gap-3.5 pb-4 border-b border-white/15">
                <div className="w-14 h-14 rounded-full bg-white/95 p-1 flex items-center justify-center shrink-0 overflow-hidden shadow-md">
                  <Image
                    src="/logo.png"
                    alt="DBRAU Agra Logo"
                    width={52}
                    height={52}
                    priority
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-serif font-bold text-base text-white leading-snug">
                    {t.programmes.hero.cardTitle}
                  </p>
                  <p className="text-xs text-[#E5B94B] font-semibold mt-0.5">
                    {t.programmes.hero.cardSub}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {t.programmes.hero.pills.map((item) => (
                  <a
                    key={item.code}
                    href="#stream-explorer"
                    className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0B1F3A]/80 hover:bg-[#0B1F3A] border border-white/15 hover:border-[#C59B27]/60 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#C59B27]/20 text-[#E5B94B] flex items-center justify-center shrink-0">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-serif font-bold text-sm text-white group-hover:text-[#E5B94B] transition-colors">
                          {item.code}
                        </p>
                        <p className="text-[11px] text-slate-300">
                          {item.stages}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#E5B94B] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-[11px] sm:text-xs font-medium text-amber-100">
                <Layers className="w-4 h-4 text-[#E5B94B] shrink-0" />
                <span>{t.programmes.hero.cardFooter}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
