"use client";

import React from "react";
import { ExternalLink, PhoneCall, ShieldCheck, Globe } from "lucide-react";
import { useAccessibility, FontScale } from "./AccessibilityProvider";
import { useLanguage } from "@/context/LanguageContext";

export function TopUtilityBar() {
  const { fontScale, setFontScale } = useAccessibility();
  const { lang, toggleLang, t } = useLanguage();

  const scaleBtn = (scale: FontScale, label: string) => (
    <button
      key={scale}
      type="button"
      onClick={() => setFontScale(scale)}
      aria-label={`Set font size ${label}`}
      aria-pressed={fontScale === scale}
      className={`px-1.5 py-0.5 text-xs rounded transition-colors ${
        fontScale === scale
          ? "bg-gold text-navy-900 font-bold"
          : "text-slate-200 hover:bg-white/10"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="bg-navy-900 text-slate-100 border-b border-gold/30 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href="https://dbrau.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-gold transition-colors"
          >
            <span>{t.utilityBar.officialPortal}</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
          <span className="text-white/25 hidden sm:inline">|</span>
          <a
            href="https://dbrauadm.samarth.edu.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-gold transition-colors"
          >
            <span>{t.utilityBar.samarthPortal}</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
          <span className="text-white/25 hidden md:inline">|</span>
          <span className="hidden md:inline-flex items-center gap-1.5 bg-gold/15 text-gold px-2 py-0.5 rounded-full border border-gold/30 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.utilityBar.ncteBadge}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="tel:18001805522"
            className="inline-flex items-center gap-1.5 text-amber-200 hover:text-gold transition-colors font-medium"
          >
            <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {t.utilityBar.antiRagging}{" "}
              <strong className="tracking-wide">1800-180-5522</strong>
            </span>
          </a>

          <span className="text-white/25 hidden sm:inline">|</span>

          <div
            className="flex items-center gap-1"
            role="group"
            aria-label="Font size controls"
          >
            {scaleBtn("sm", "A-")}
            {scaleBtn("md", "A")}
            {scaleBtn("lg", "A+")}
          </div>

          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border border-white/25 hover:border-gold transition-colors font-semibold bg-white/5"
            aria-label="Toggle Hindi or English"
            aria-pressed={lang === "hi"}
          >
            <Globe className="w-3 h-3 text-gold" aria-hidden="true" />
            <span className={lang === "hi" ? "text-[#E5B94B] font-bold" : "text-slate-300"}>
              हिन्दी
            </span>
            <span className="text-white/30">/</span>
            <span className={lang === "en" ? "text-[#E5B94B] font-bold" : "text-slate-300"}>
              EN
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
