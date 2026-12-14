"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Shield } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface NavItem {
  key: string;
  label: string;
  href: string;
  children?: { label: string; href: string; desc: string }[];
}

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const navItems: NavItem[] = [
    { key: "home", label: t.navbar.items.home, href: "/" },
    {
      key: "about",
      label: t.navbar.items.about,
      href: "/about",
      children: [
        {
          label: t.navbar.dropdowns.about1Title,
          href: "/about",
          desc: t.navbar.dropdowns.about1Desc,
        },
        {
          label: t.navbar.dropdowns.about2Title,
          href: "/about#disclosures",
          desc: t.navbar.dropdowns.about2Desc,
        },
      ],
    },
    {
      key: "programmes",
      label: t.navbar.items.programmes,
      href: "/programmes",
      children: [
        {
          label: t.navbar.dropdowns.prog1Title,
          href: "/programmes",
          desc: t.navbar.dropdowns.prog1Desc,
        },
        {
          label: t.navbar.dropdowns.prog2Title,
          href: "/programmes#entry-exit",
          desc: t.navbar.dropdowns.prog2Desc,
        },
      ],
    },
    {
      key: "admissions",
      label: t.navbar.items.admissions,
      href: "/admissions",
      children: [
        {
          label: t.navbar.dropdowns.adm1Title,
          href: "/admissions",
          desc: t.navbar.dropdowns.adm1Desc,
        },
        {
          label: t.navbar.dropdowns.adm2Title,
          href: "/admissions#fees",
          desc: t.navbar.dropdowns.adm2Desc,
        },
      ],
    },
    {
      key: "curriculum",
      label: t.navbar.items.curriculum,
      href: "/curriculum",
      children: [
        {
          label: t.navbar.dropdowns.curr1Title,
          href: "/curriculum",
          desc: t.navbar.dropdowns.curr1Desc,
        },
        {
          label: t.navbar.dropdowns.curr2Title,
          href: "/curriculum#syllabus-hub",
          desc: t.navbar.dropdowns.curr2Desc,
        },
      ],
    },
    {
      key: "faculty",
      label: t.navbar.items.faculty,
      href: "/faculty-infrastructure",
    },
    {
      key: "studentCorner",
      label: t.navbar.items.studentCorner,
      href: "/student-corner",
      children: [
        {
          label: t.navbar.dropdowns.sc1Title,
          href: "/student-corner",
          desc: t.navbar.dropdowns.sc1Desc,
        },
        {
          label: t.navbar.dropdowns.sc2Title,
          href: "/student-corner#grievance",
          desc: t.navbar.dropdowns.sc2Desc,
        },
        {
          label: t.navbar.dropdowns.sc3Title,
          href: "/student-corner#gallery",
          desc: t.navbar.dropdowns.sc3Desc,
        },
      ],
    },
    { key: "contact", label: t.navbar.items.contact, href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-navy/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Institutional Identity Strip */}
        <div className="flex items-center justify-between h-20 gap-3 xl:gap-4">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white p-0.5 shadow-sm flex items-center justify-center shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
              <Image
                src="/logo.png"
                alt="Dr. Bhimrao Ambedkar University, Agra Logo"
                width={56}
                height={56}
                priority
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="font-serif font-bold text-navy text-xs sm:text-[15px] leading-tight tracking-tight whitespace-nowrap">
                {t.navbar.univName}
              </p>
              <p className="text-[11px] sm:text-xs font-semibold text-maroon uppercase tracking-wider mt-0.5 whitespace-nowrap">
                {t.navbar.univSubtitle}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-0.5"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() =>
                    item.children && setOpenDropdown(item.key)
                  }
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-maroon bg-maroon-50 font-semibold"
                        : "text-navy hover:text-maroon hover:bg-navy-50/70"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.children && (
                      <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                    )}
                  </Link>

                  {item.children && openDropdown === item.key && (
                    <div className="absolute left-0 top-full pt-1.5 w-72 z-50">
                      <div className="bg-white rounded-xl shadow-institutional border border-navy/10 p-2">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-3 py-2.5 rounded-lg hover:bg-navy-50 transition-colors"
                          >
                            <div className="text-sm font-semibold text-navy">
                              {sub.label}
                            </div>
                            <div className="text-xs text-slate-600 mt-0.5">
                              {sub.desc}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Actions & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/admin"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-navy border border-navy/15 hover:border-navy/40 hover:bg-navy-50 transition-colors"
              title="Staff Admin Portal"
            >
              <Shield className="w-3.5 h-3.5 text-maroon" aria-hidden="true" />
              <span>{t.navbar.admin}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden p-2 rounded-lg text-navy hover:bg-navy-50 border border-navy/10"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-navy/10 bg-white max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <div key={item.href} className="border-b border-slate-100 pb-1">
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-navy hover:bg-navy-50"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pl-5 space-y-1 pb-1">
                    {item.children.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-3 py-1.5 text-xs text-slate-600 hover:text-maroon"
                      >
                        • {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-navy/20 text-navy text-sm font-semibold"
              >
                <Shield className="w-4 h-4 text-maroon" />
                <span>{t.navbar.staffAdmin}</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
