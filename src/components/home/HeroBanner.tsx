"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Download,
  Layers,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { AcademicCalendarButton } from "./AcademicCalendarModal";
import { useLanguage } from "@/context/LanguageContext";

export function HeroBanner() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#0B1F3A] text-white">
      {/* Full-Bleed Architectural Campus Backdrop */}
      <Image
        src="/home_hero.png"
        alt="Dr. Bhimrao Ambedkar University Agra Heritage Campus Architecture"
        fill
        priority
        className="object-cover object-center opacity-40"
      />

      {/* Multi-Stop Directional Navy Gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg, rgba(11,31,58,0.97) 0%, rgba(11,31,58,0.88) 52%, rgba(11,31,58,0.55) 100%)",
        }}
      />

      {/* Faint Geometric Heritage Grid Watermark */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Soft Radial Gold Ambient Glow Behind Right Column */}
      <div
        className="absolute -right-20 top-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full pointer-events-none blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(197, 155, 39, 0.16) 0%, rgba(197, 155, 39, 0) 70%)",
        }}
      />

      {/* Main 12-Column Editorial Split */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-7 sm:pt-10 sm:pb-8 lg:pt-12 lg:pb-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column (7 Cols) — Prestige Typography & Primary Actions */}
          <div className="lg:col-span-7 space-y-4">
            {/* Institutional Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#C59B27]/40 text-xs font-semibold tracking-wider text-amber-100 shadow-sm">
                <ShieldCheck
                  className="w-4 h-4 text-[#E5B94B] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.home.hero.eyebrow}</span>
              </span>
            </motion.div>

            {/* Main Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
              className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-white leading-[1.16] tracking-tight"
            >
              {t.home.hero.headlinePre}
              <br />
              <span className="text-[#E5B94B] underline decoration-[#C59B27]/50 decoration-2 underline-offset-4">
                {t.home.hero.headlineHighlight}
              </span>{" "}
              {t.home.hero.headlinePost}
            </motion.h1>

            {/* Authoritative 2-Line Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
              className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl"
            >
              {t.home.hero.subPre}{" "}
              <strong className="text-white font-semibold">
                {t.home.hero.subBold}
              </strong>{" "}
              {t.home.hero.subPost}
            </motion.p>

            {/* Refined Quick Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
              className="pt-1 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="https://ncet.samarth.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7A1C1C] to-[#991B1B] text-white font-bold text-sm border border-[#C59B27]/60 shadow-[0_0_20px_rgba(197,155,39,0.22)] hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(197,155,39,0.32)] transition-all"
              >
                <span>{t.home.hero.ctaPrimary}</span>
                <ArrowUpRight className="w-4 h-4 text-[#E5B94B]" aria-hidden="true" />
              </a>

              <a
                href="/sample-docs/itep-dbrau-brochure-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white text-sm font-semibold transition-all"
              >
                <Download className="w-4 h-4 text-[#E5B94B]" aria-hidden="true" />
                <span>{t.home.hero.ctaSecondary}</span>
              </a>

              <AcademicCalendarButton />
            </motion.div>
          </div>

          {/* Right Column (5 Cols) — Framed Campus Showcase & Floating Stat Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: "easeOut" }}
            className="lg:col-span-5 relative pb-8 sm:pb-6"
          >
            {/* Editorial Framed Campus Card */}
            <div className="relative rounded-2xl p-1.5 bg-gradient-to-br from-[#C59B27]/50 via-white/15 to-[#C59B27]/25 shadow-2xl">
              <div className="relative h-[280px] sm:h-[340px] w-full rounded-[13px] overflow-hidden border border-[#C59B27]/40 bg-[#091B33]">
                <Image
                  src="/home_hero.png"
                  alt="DBRAU Agra Paliwal Park & Khandari Heritage Campus"
                  fill
                  priority
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/80 via-transparent to-[#0B1F3A]/20" />

                {/* Official DBRAU Crest Medallion at Top-Left */}
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#C59B27]/60 shadow-lg">
                  <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 flex items-center justify-center">
                    <Image
                      src="/logo.png"
                      alt="DBRAU Agra Official Crest"
                      width={32}
                      height={32}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="pr-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#0B1F3A] leading-none">
                      {t.home.hero.crestTitle}
                    </p>
                    <p className="text-[9px] font-semibold text-[#7A1C1C] mt-0.5 leading-none">
                      {t.home.hero.crestSub}
                    </p>
                  </div>
                </div>

                {/* Campus Location Caption */}
                <div className="absolute bottom-12 sm:bottom-10 left-4 right-4 flex items-center gap-1.5 text-xs text-slate-200 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#E5B94B] shrink-0" />
                  <span>{t.home.hero.crestLocation}</span>
                </div>
              </div>
            </div>

            {/* Floating Glassmorphic Stat Card (Bottom-Left) */}
            <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-1 sm:-left-4 bg-[#0B1F3A]/85 backdrop-blur-md border border-[#C59B27]/45 rounded-xl px-4 py-3 shadow-xl flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#C59B27]/20 text-[#E5B94B] flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-tight">
                  {t.home.hero.statTitle}
                </p>
                <p className="text-[11px] text-[#E5B94B] font-medium mt-0.5">
                  {t.home.hero.statSub}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Trust Strip inside Hero */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
          className="mt-7 rounded-xl bg-white/[0.07] backdrop-blur-md border border-white/15 px-4 py-3"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-0 lg:divide-x lg:divide-white/15 text-center">
            {t.home.hero.trustPillars.map((pillar) => (
              <div
                key={pillar}
                className="flex items-center justify-center gap-2 px-3 text-xs sm:text-[13px] font-medium text-slate-100"
              >
                <BookOpen
                  className="w-3.5 h-3.5 text-[#E5B94B] shrink-0 hidden sm:inline"
                  aria-hidden="true"
                />
                <span>{pillar}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
