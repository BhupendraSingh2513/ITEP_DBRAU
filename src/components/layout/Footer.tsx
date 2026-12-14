"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ExternalLink, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-navy-900 text-slate-200 border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* University Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-white p-0.5 shadow-sm flex items-center justify-center shrink-0 overflow-hidden">
                <Image
                  src="/logo.png"
                  alt="Dr. Bhimrao Ambedkar University, Agra Logo"
                  width={56}
                  height={56}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif font-bold text-white text-base leading-snug">
                  {t.footer.brandName}
                </h3>
                <p className="text-xs text-gold font-medium">
                  {t.footer.estText}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {t.footer.desc}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-gold/30 text-xs text-gold font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.footer.compliantBadge}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              {t.footer.col1Title}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  {t.footer.col1Links.about}
                </Link>
              </li>
              <li>
                <Link
                  href="/programmes"
                  className="hover:text-gold transition-colors"
                >
                  {t.footer.col1Links.programmes}
                </Link>
              </li>
              <li>
                <Link
                  href="/admissions"
                  className="hover:text-gold transition-colors"
                >
                  {t.footer.col1Links.admissions}
                </Link>
              </li>
              <li>
                <Link
                  href="/curriculum"
                  className="hover:text-gold transition-colors"
                >
                  {t.footer.col1Links.curriculum}
                </Link>
              </li>
              <li>
                <Link
                  href="/faculty-infrastructure"
                  className="hover:text-gold transition-colors"
                >
                  {t.footer.col1Links.faculty}
                </Link>
              </li>
            </ul>
          </div>

          {/* Mandatory Disclosures & Student Support */}
          <div>
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              {t.footer.col2Title}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about#disclosures"
                  className="hover:text-gold transition-colors"
                >
                  {t.footer.col2Links.disclosures}
                </Link>
              </li>
              <li>
                <Link
                  href="/student-corner"
                  className="hover:text-gold transition-colors"
                >
                  {t.footer.col2Links.notices}
                </Link>
              </li>
              <li>
                <Link
                  href="/student-corner#grievance"
                  className="hover:text-gold transition-colors"
                >
                  {t.footer.col2Links.grievance}
                </Link>
              </li>
              <li>
                <a
                  href="https://ncte.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-gold transition-colors"
                >
                  <span>{t.footer.col2Links.nctePortal}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link href="/admin" className="hover:text-gold transition-colors">
                  {t.footer.col2Links.admin}
                </Link>
              </li>
            </ul>
          </div>

          {/* Campus Address */}
          <div>
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              {t.footer.col3Title}
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-gold shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{t.footer.addressText}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <a href="tel:+915622852118" className="hover:text-gold">
                  +91-562-2852118 {t.footer.helplineSuffix}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <a href="mailto:itep@dbrau.ac.in" className="hover:text-gold">
                  itep@dbrau.ac.in
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-black/30 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {t.footer.copyrightPrefix}
          </p>
          <p>{t.footer.bottomRight}</p>
        </div>
      </div>
    </footer>
  );
}
