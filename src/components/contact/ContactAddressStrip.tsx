"use client";

import React, { useState } from "react";
import { Check, Copy, Mail, MapPin, Phone, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ContactAddressStrip() {
  const { t } = useLanguage();
  const ca = t.contact.addressStrip;
  const [copied, setCopied] = useState(false);

  async function handleCopyAddress() {
    try {
      await navigator.clipboard.writeText(ca.postalText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {/* Card 1: Official Postal Address */}
      <div className="bg-white rounded-2xl p-5 border border-navy/10 border-t-4 border-t-[#C59B27] shadow-card flex flex-col justify-between gap-4">
        <div>
          <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center mb-3">
            <MapPin className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-serif font-bold text-base text-[#0B1F3A]">
            {ca.postalTitle}
          </h2>
          <p className="mt-2 text-xs text-slate-600 leading-relaxed">
            {ca.postalText}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyAddress}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-navy-50 hover:bg-[#0B1F3A] hover:text-white text-[#0B1F3A] text-xs font-bold transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>{ca.copiedBtn}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>{ca.copyBtn}</span>
            </>
          )}
        </button>
      </div>

      {/* Card 2: Admission & Counselling Helpline */}
      <div className="bg-white rounded-2xl p-5 border border-navy/10 border-t-4 border-t-[#C59B27] shadow-card flex flex-col justify-between gap-4">
        <div>
          <div className="w-10 h-10 rounded-xl bg-[#7A1C1C] text-[#E5B94B] flex items-center justify-center mb-3">
            <Phone className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-serif font-bold text-base text-[#0B1F3A]">
            {ca.helplineTitle}
          </h2>
          <p className="mt-2 text-xs text-slate-600 leading-relaxed">
            {ca.helplineDesc}
          </p>
          <div className="mt-2.5 space-y-1 text-xs font-bold text-[#0B1F3A]">
            <a href="tel:+915622852118" className="block hover:text-[#7A1C1C]">
              +91-562-2852118
            </a>
            <a href="tel:+915622852136" className="block hover:text-[#7A1C1C]">
              +91-562-2852136
            </a>
          </div>
        </div>
        <p className="text-[11px] font-medium text-slate-500">
          {ca.helplineHours}
        </p>
      </div>

      {/* Card 3: Official Departmental Emails */}
      <div className="bg-white rounded-2xl p-5 border border-navy/10 border-t-4 border-t-[#C59B27] shadow-card flex flex-col justify-between gap-4">
        <div>
          <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-[#E5B94B] flex items-center justify-center mb-3">
            <Mail className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-serif font-bold text-base text-[#0B1F3A]">
            {ca.emailTitle}
          </h2>
          <div className="mt-2.5 space-y-2.5 text-xs">
            <div>
              <p className="text-slate-500">{ca.emailRole1}</p>
              <a
                href="mailto:itep@dbrau.ac.in"
                className="font-bold text-[#7A1C1C] hover:underline"
              >
                itep@dbrau.ac.in
              </a>
            </div>
            <div>
              <p className="text-slate-500">{ca.emailRole2}</p>
              <a
                href="mailto:registrar@dbrau.ac.in"
                className="font-bold text-[#0B1F3A] hover:underline"
              >
                registrar@dbrau.ac.in
              </a>
            </div>
          </div>
        </div>
        <p className="text-[11px] font-medium text-slate-500">{ca.emailNote}</p>
      </div>

      {/* Card 4: In-Person Counselling & Campus Tour */}
      <div className="bg-white rounded-2xl p-5 border border-navy/10 border-t-4 border-t-[#C59B27] shadow-card flex flex-col justify-between gap-4">
        <div>
          <div className="w-10 h-10 rounded-xl bg-[#7A1C1C] text-[#E5B94B] flex items-center justify-center mb-3">
            <Users className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-serif font-bold text-base text-[#0B1F3A]">
            {ca.tourTitle}
          </h2>
          <p className="mt-2 text-xs text-slate-600 leading-relaxed">
            {ca.tourDesc}
          </p>
        </div>
        <a
          href="#campus-map"
          className="inline-flex items-center justify-center px-3 py-2 rounded-xl bg-gold-50 hover:bg-[#C59B27] text-[#0B1F3A] border border-[#C59B27]/50 text-xs font-bold transition-colors"
        >
          {ca.tourBtn}
        </a>
      </div>
    </section>
  );
}
