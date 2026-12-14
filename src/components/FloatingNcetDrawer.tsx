"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Home,
  Info,
  Layers,
  LayoutGrid,
  MessageCircle,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface ExploreMeta {
  id: string;
  href?: string;
  action?: "ncet-modal";
  badgeVariant?: "admissions" | "ncte" | "popular" | "semesters" | "new";
  featured?: boolean;
  icon: React.ElementType;
  keywords: string;
}

const ITEM_META: Record<string, ExploreMeta> = {
  "apply-ncet": {
    id: "apply-ncet",
    action: "ncet-modal",
    badgeVariant: "admissions",
    featured: true,
    icon: FileCheck2,
    keywords: "apply ncet samarth admission registration entrance 2026 आवेदन प्रवेश",
  },
  home: {
    id: "home",
    href: "/",
    icon: Home,
    keywords: "home overview highlights ticker main मुख्य पृष्ठ",
  },
  about: {
    id: "about",
    href: "/about",
    badgeVariant: "ncte",
    icon: Info,
    keywords: "about legacy 1927 ncte mandatory disclosures affidavits परिचय प्रकटीकरण",
  },
  programmes: {
    id: "programmes",
    href: "/programmes",
    badgeVariant: "popular",
    icon: Layers,
    keywords: "programmes ba bed bsc bed bcom bed streams entry exit पाठ्यक्रम",
  },
  admissions: {
    id: "admissions",
    href: "/admissions",
    icon: GraduationCap,
    keywords: "admissions eligibility fees structure reservation up quota प्रवेश शुल्क पात्रता",
  },
  curriculum: {
    id: "curriculum",
    href: "/curriculum",
    badgeVariant: "semesters",
    icon: BookOpen,
    keywords: "curriculum syllabus syllabi pdf 8 semesters internship iks पाठ्यचर्या सिलेबस",
  },
  faculty: {
    id: "faculty",
    href: "/faculty-infrastructure",
    icon: Users,
    keywords: "faculty professors infrastructure smart labs library campus संकाय प्रयोगशाला",
  },
  "student-corner": {
    id: "student-corner",
    href: "/student-corner",
    badgeVariant: "new",
    icon: Bell,
    keywords:
      "notices circulars scholarship nsp results grievance anti ragging gallery सूचनाएँ छात्रवृत्ति",
  },
};

const BADGE_STYLES: Record<NonNullable<ExploreMeta["badgeVariant"]>, string> = {
  admissions: "bg-emerald-50 text-emerald-800 border-emerald-200",
  ncte: "bg-blue-50 text-[#0B1F3A] border-[#0B1F3A]/20",
  popular: "bg-amber-50 text-amber-800 border-amber-200",
  semesters: "bg-slate-100 text-[#0B1F3A] border-slate-200",
  new: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export function FloatingNcetDrawer() {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [ncetModalOpen, setNcetModalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isAdminRoute = pathname.startsWith("/admin");

  const exploreItems = useMemo(() => {
    return t.drawer.items.map((item) => ({
      ...item,
      ...ITEM_META[item.id],
    }));
  }, [t]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return exploreItems;
    return exploreItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [exploreItems, query]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => searchInputRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open && !ncetModalOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (ncetModalOpen) {
          setNcetModalOpen(false);
        } else if (open) {
          setOpen(false);
        }
      }
    }

    function handleMouseDown(e: MouseEvent) {
      if (
        open &&
        !ncetModalOpen &&
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [open, ncetModalOpen]);

  if (isAdminRoute) {
    return null;
  }

  function handleItemClick(item: (typeof exploreItems)[number]) {
    setOpen(false);
    if (item.action === "ncet-modal") {
      setNcetModalOpen(true);
    } else if (item.href) {
      router.push(item.href);
    }
  }

  return (
    <>
      <div
        ref={containerRef}
        className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
      >
        {/* Floating Popover Drawer Card */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              role="dialog"
              aria-label={t.drawer.title}
              className="w-[calc(100vw-2rem)] sm:w-[420px] max-h-[82vh] overflow-y-auto rounded-3xl bg-white shadow-[0_24px_60px_rgba(11,31,58,0.28)] border border-slate-200/90 p-5 space-y-4"
            >
              {/* Header Row */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-white border border-slate-200 p-0.5 shadow-sm flex items-center justify-center shrink-0 overflow-hidden">
                    <Image
                      src="/logo.png"
                      alt="DBRAU Agra Logo"
                      width={42}
                      height={42}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="font-serif font-bold text-base text-[#0B1F3A] leading-tight">
                        {t.drawer.title}
                      </h2>
                      <span className="bg-blue-50 text-[#0B1F3A] border border-[#0B1F3A]/15 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                        {t.drawer.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {t.drawer.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Quick Navigation"
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center shrink-0 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Live Instant Search Bar */}
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && filteredItems.length > 0) {
                      e.preventDefault();
                      handleItemClick(filteredItems[0]);
                    }
                  }}
                  placeholder={t.drawer.searchPlaceholder}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border-2 border-[#0B1F3A]/80 focus:border-[#C59B27] focus:outline-none text-xs sm:text-sm text-[#0B1F3A] placeholder:text-slate-400"
                />
              </div>

              {/* Section 01 EXPLORE */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between px-0.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#0B1F3A] text-[#E5B94B] text-[10px] font-bold flex items-center justify-center">
                      01
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B1F3A]">
                      {t.drawer.exploreLabel}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">
                    {t.drawer.dbrauTag}
                  </span>
                </div>

                {filteredItems.length === 0 ? (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center space-y-1">
                    <p className="text-xs font-semibold text-[#0B1F3A]">
                      {t.drawer.noMatchPrefix} “{query}”
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {t.drawer.noMatchHint}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {filteredItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleItemClick(item)}
                          className={`w-full text-left rounded-2xl p-3 border transition-all flex items-center justify-between gap-3 group ${
                            item.featured
                              ? "border-[#7A1C1C]/30 bg-[#7A1C1C]/[0.04] hover:bg-[#7A1C1C]/[0.08]"
                              : "border-slate-200/80 bg-white hover:bg-slate-50 hover:border-[#C59B27]/60"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                                item.featured
                                  ? "bg-[#7A1C1C] text-[#E5B94B]"
                                  : "bg-[#0B1F3A]/5 text-[#0B1F3A] group-hover:bg-[#0B1F3A] group-hover:text-[#E5B94B] transition-colors"
                              }`}
                            >
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-xs sm:text-[13px] font-bold text-[#0B1F3A] leading-tight">
                                  {item.title}
                                </span>
                                {item.badge && item.badgeVariant && (
                                  <span
                                    className={`text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-full border ${
                                      BADGE_STYLES[item.badgeVariant]
                                    }`}
                                  >
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-slate-500 truncate mt-0.5">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#7A1C1C] group-hover:translate-x-0.5 shrink-0 transition-all" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Bottom QUICK ACTIONS — 3-Column Grid */}
              <div className="pt-2 border-t border-slate-100 space-y-2.5">
                <div className="flex items-center justify-between px-0.5">
                  <div className="flex items-center gap-1.5">
                    <Sparkles
                      className="w-3.5 h-3.5 text-[#C59B27]"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B1F3A]">
                      {t.drawer.quickActionsLabel}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">
                    {t.drawer.fastTrack}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setNcetModalOpen(true);
                    }}
                    className="text-left rounded-2xl p-3 bg-gradient-to-br from-[#7A1C1C] to-[#0B1F3A] text-white shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between w-full">
                      <GraduationCap className="w-4 h-4 text-[#E5B94B]" />
                      <ArrowRight className="w-3.5 h-3.5 text-amber-200" />
                    </div>
                    <div>
                      <p className="text-xs font-bold leading-tight">
                        {t.drawer.qa1Title}
                      </p>
                      <p className="text-[10px] text-slate-200 mt-0.5">
                        {t.drawer.qa1Sub}
                      </p>
                    </div>
                  </button>

                  <Link
                    href="/admissions#fee-structure"
                    onClick={() => setOpen(false)}
                    className="text-left rounded-2xl p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200/90 text-[#0B1F3A] transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between w-full">
                      <Download className="w-4 h-4 text-[#7A1C1C]" />
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-xs font-bold leading-tight">
                        {t.drawer.qa2Title}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        {t.drawer.qa2Sub}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/contact#inquiry-form"
                    onClick={() => setOpen(false)}
                    className="text-left rounded-2xl p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200/90 text-[#0B1F3A] transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between w-full">
                      <MessageCircle className="w-4 h-4 text-[#0B1F3A]" />
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-xs font-bold leading-tight">
                        {t.drawer.qa3Title}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        {t.drawer.qa3Sub}
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Squircle Trigger Button */}
        <div className="relative group flex items-center gap-3">
          {!open && (
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0B1F3A]/95 text-white text-[11px] font-semibold border border-[#C59B27]/40 shadow-lg opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
              <span>{t.drawer.tooltip}</span>
            </span>
          )}

          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 20 }}
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={t.drawer.title}
            style={{
              boxShadow:
                "0 14px 34px rgba(11, 31, 58, 0.42), inset 0 1px 1px rgba(255, 255, 255, 0.28)",
            }}
            className="relative w-14 h-14 rounded-[18px] bg-gradient-to-br from-[#2B4B96] via-[#142A58] to-[#08152E] text-white ring-1 ring-[#C59B27]/45 hover:ring-[#E5B94B]/80 hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
          >
            <span
              className="absolute inset-0 rounded-[18px] pointer-events-none opacity-40"
              style={{
                background:
                  "radial-gradient(circle at 25% 20%, rgba(255,255,255,0.32), transparent 55%)",
              }}
            />

            {open ? (
              <X className="relative w-6 h-6 text-white" />
            ) : (
              <LayoutGrid
                className="relative w-6 h-6 text-white stroke-[2]"
                aria-hidden="true"
              />
            )}

            {!open && (
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center">
                <span className="absolute inline-flex h-6 w-6 rounded-full bg-amber-400/35 animate-ping" />
                <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-gradient-to-br from-[#FBBF24] to-[#D97706] ring-[2.5px] ring-white shadow-sm" />
              </span>
            )}
          </motion.button>
        </div>
      </div>

      {/* Interactive "Apply via NCET" Step Gateway Modal */}
      <AnimatePresence>
        {ncetModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0B1F3A]/75 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ncet-gateway-title"
            onClick={() => setNcetModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#C59B27]/50"
            >
              <div className="bg-[#0B1F3A] text-white px-6 py-5 flex items-center justify-between border-b-2 border-[#C59B27]">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                    <Image
                      src="/logo.png"
                      alt="DBRAU Agra Crest"
                      width={42}
                      height={42}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h2
                      id="ncet-gateway-title"
                      className="font-serif font-bold text-lg text-white"
                    >
                      {t.drawer.modal.title}
                    </h2>
                    <p className="text-xs text-[#E5B94B]">
                      {t.drawer.modal.sub}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setNcetModalOpen(false)}
                  aria-label="Close application modal"
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="rounded-2xl p-4 bg-[#F8FAFC] border border-navy/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0B1F3A] text-[#E5B94B] text-[11px] font-bold">
                      {t.drawer.modal.step1Label}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {t.drawer.modal.step1Tag}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-sm text-[#0B1F3A]">
                    {t.drawer.modal.step1Title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t.drawer.modal.step1Desc}
                  </p>
                  <a
                    href="https://ncet.samarth.ac.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1F3A] hover:bg-[#173C6B] text-white text-xs font-bold transition-colors"
                  >
                    <span>{t.drawer.modal.step1Btn}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#E5B94B]" />
                  </a>
                </div>

                <div className="rounded-2xl p-4 bg-[#7A1C1C]/[0.04] border border-[#7A1C1C]/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#7A1C1C] text-[#E5B94B] text-[11px] font-bold">
                      {t.drawer.modal.step2Label}
                    </span>
                    <span className="text-[11px] font-semibold text-[#7A1C1C]">
                      {t.drawer.modal.step2Tag}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-sm text-[#0B1F3A]">
                    {t.drawer.modal.step2Title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t.drawer.modal.step2Desc}
                  </p>
                  <a
                    href="https://dbrauadm.samarth.edu.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#7A1C1C] hover:bg-[#581212] text-white text-xs font-bold transition-colors"
                  >
                    <span>{t.drawer.modal.step2Btn}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#E5B94B]" />
                  </a>
                </div>

                <div className="rounded-2xl p-4 bg-gold-50 border border-[#C59B27]/40 space-y-2">
                  <p className="text-xs font-bold text-[#0B1F3A] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7A1C1C]" />
                    <span>{t.drawer.modal.checklistTitle}</span>
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {t.drawer.modal.checklistDesc}
                  </p>
                  <Link
                    href="/admissions"
                    onClick={() => setNcetModalOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#7A1C1C] hover:underline"
                  >
                    <span>{t.drawer.modal.checklistLink}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
