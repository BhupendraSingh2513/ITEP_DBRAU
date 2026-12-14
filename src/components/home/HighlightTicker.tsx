"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Megaphone, Pause, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translateCategory } from "@/lib/translations";

interface TickerNotice {
  _id: string;
  title: string;
  category: string;
}

export function HighlightTicker({ notices }: { notices: TickerNotice[] }) {
  const [paused, setPaused] = useState(false);
  const { lang, t } = useLanguage();

  if (!notices.length) return null;

  const items = [...notices, ...notices];

  return (
    <div className="bg-maroon text-white border-y border-gold/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3 py-2.5">
        <div className="flex items-center gap-1.5 bg-gold text-navy-900 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider shrink-0">
          <Megaphone className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.home.ticker.badge}</span>
        </div>

        <div
          className={`flex-1 overflow-hidden ${paused ? "" : "ticker-paused"}`}
        >
          <div className={`animate-ticker gap-10 ${paused ? "paused" : ""}`}>
            {items.map((n, idx) => (
              <Link
                key={`${n._id}-${idx}`}
                href="/student-corner"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-amber-50 hover:text-gold whitespace-nowrap transition-colors"
              >
                <span className="px-2 py-0.5 rounded bg-white/15 text-[11px] font-semibold text-gold">
                  {translateCategory(n.category, lang)}
                </span>
                <span>{n.title}</span>
              </Link>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={
            paused ? t.home.ticker.resumeLabel : t.home.ticker.pauseLabel
          }
          className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-gold shrink-0 transition-colors"
          title={paused ? t.home.ticker.resumeLabel : t.home.ticker.pauseLabel}
        >
          {paused ? (
            <Play className="w-3.5 h-3.5" />
          ) : (
            <Pause className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}
