"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FilePlus2,
  Search,
  Send,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translateCategory, formatDateLocale } from "@/lib/translations";

type GrievanceTab = "submit" | "track";

const GRIEVANCE_CATS = [
  "Academic",
  "Anti-Ragging",
  "Infrastructure",
  "Scholarship",
  "Examination",
  "Other",
] as const;

export function GrievanceForm() {
  const { lang, t } = useLanguage();
  const gf = t.studentCorner.grievanceSection.form;
  const [activeTab, setActiveTab] = useState<GrievanceTab>("submit");

  const [form, setForm] = useState({
    studentName: "",
    enrollmentOrRollNo: "",
    email: "",
    phone: "",
    category: "Academic",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [ticketId, setTicketId] = useState("");
  const [copied, setCopied] = useState(false);

  // Ticket tracker state
  const [lookupId, setLookupId] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupResult, setLookupResult] = useState<{
    ticketId: string;
    category: string;
    status: string;
    studentName: string;
    createdAt: string;
  } | null>(null);
  const [lookupError, setLookupError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setTicketId("");
    setCopied(false);

    try {
      const res = await fetch("/api/grievances", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit grievance.");
      } else {
        setTicketId(data.ticketId);
        setLookupId(data.ticketId);
        setForm({
          studentName: "",
          enrollmentOrRollNo: "",
          email: "",
          phone: "",
          category: "Academic",
          message: "",
        });
      }
    } catch {
      setError("Network error while submitting grievance.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopy() {
    if (!ticketId) return;
    try {
      await navigator.clipboard.writeText(ticketId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard permissions error
    }
  }

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    setLookupError("");
    setLookupResult(null);
    if (!lookupId.trim()) return;

    setLookupLoading(true);
    try {
      const res = await fetch(
        `/api/grievances?ticketId=${encodeURIComponent(lookupId.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setLookupError(data.error || "Ticket not found.");
      } else {
        setLookupResult(data.data);
      }
    } catch {
      setLookupError("Unable to check ticket status right now.");
    } finally {
      setLookupLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-navy/10 shadow-institutional overflow-hidden">
      {/* Tab Header */}
      <div className="bg-[#0B1F3A] px-4 sm:px-6 pt-4 flex flex-wrap gap-2 border-b-2 border-[#C59B27]">
        <button
          type="button"
          onClick={() => setActiveTab("submit")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-bold transition-colors ${
            activeTab === "submit"
              ? "bg-white text-[#0B1F3A]"
              : "text-slate-200 hover:bg-white/10"
          }`}
        >
          <FilePlus2 className="w-4 h-4 text-[#7A1C1C]" />
          <span>{gf.tabSubmit}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("track")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-bold transition-colors ${
            activeTab === "track"
              ? "bg-white text-[#0B1F3A]"
              : "text-slate-200 hover:bg-white/10"
          }`}
        >
          <Search className="w-4 h-4 text-[#C59B27]" />
          <span>{gf.tabTrack}</span>
        </button>
      </div>

      {/* Submission Tab */}
      {activeTab === "submit" ? (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#0B1F3A]">
              {gf.submitTitle}
            </h3>
            <p className="text-xs text-slate-600 mt-1">{gf.submitSub}</p>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-maroon-50 border border-maroon/20 text-[#7A1C1C] text-xs font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {ticketId && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                <span>{gf.successTitle}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span>{gf.ticketLabel}</span>
                <strong className="font-mono text-sm bg-white px-2.5 py-1 rounded-lg border border-emerald-300 text-[#0B1F3A]">
                  {ticketId}
                </strong>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B1F3A] text-white text-[11px] font-semibold hover:bg-[#173C6B]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E5B94B]" />
                      <span>{gf.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#E5B94B]" />
                      <span>{gf.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                {gf.nameLabel}
              </label>
              <input
                type="text"
                required
                value={form.studentName}
                onChange={(e) =>
                  setForm({ ...form, studentName: e.target.value })
                }
                placeholder={gf.namePh}
                className="w-full px-3.5 py-2.5 rounded-xl border border-navy/15 text-sm focus:border-[#C59B27] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                {gf.rollLabel}
              </label>
              <input
                type="text"
                required
                value={form.enrollmentOrRollNo}
                onChange={(e) =>
                  setForm({ ...form, enrollmentOrRollNo: e.target.value })
                }
                placeholder={gf.rollPh}
                className="w-full px-3.5 py-2.5 rounded-xl border border-navy/15 text-sm focus:border-[#C59B27] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                {gf.emailLabel}
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder={gf.emailPh}
                className="w-full px-3.5 py-2.5 rounded-xl border border-navy/15 text-sm focus:border-[#C59B27] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                {gf.phoneLabel}
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder={gf.phonePh}
                className="w-full px-3.5 py-2.5 rounded-xl border border-navy/15 text-sm focus:border-[#C59B27] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                {gf.categoryLabel}
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-navy/15 text-sm bg-white focus:border-[#C59B27] focus:outline-none"
              >
                {GRIEVANCE_CATS.map((cat) => (
                  <option key={cat} value={cat}>
                    {translateCategory(cat, lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
              {gf.msgLabel}
            </label>
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder={gf.msgPh}
              className="w-full px-3.5 py-2.5 rounded-xl border border-navy/15 text-sm focus:border-[#C59B27] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7A1C1C] hover:bg-[#581212] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
          >
            <Send className="w-4 h-4 text-[#E5B94B]" />
            <span>{submitting ? gf.submittingBtn : gf.submitBtn}</span>
          </button>
        </form>
      ) : (
        /* Track Existing Ticket Tab */
        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#0B1F3A]">
              {gf.trackTitle}
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              {gf.trackSubPrefix}{" "}
              <code className="font-mono font-semibold text-[#7A1C1C]">
                DBRAU-ITEP-2026-1042
              </code>
              {gf.trackSubSuffix}
            </p>
          </div>

          <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              required
              value={lookupId}
              onChange={(e) => setLookupId(e.target.value)}
              placeholder={gf.trackPh}
              className="flex-1 px-4 py-2.5 rounded-xl border border-navy/15 text-sm font-mono focus:border-[#C59B27] focus:outline-none"
            />
            <button
              type="submit"
              disabled={lookupLoading}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#173C6B] text-white font-semibold text-sm transition-colors"
            >
              <Search className="w-4 h-4 text-[#E5B94B]" />
              <span>{lookupLoading ? gf.checkingBtn : gf.trackBtn}</span>
            </button>
          </form>

          {lookupError && (
            <div className="p-3 rounded-xl bg-maroon-50 border border-maroon/20 text-[#7A1C1C] text-xs font-medium">
              {lookupError}
            </div>
          )}

          {lookupResult && (
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#C59B27]/50 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-navy/10">
                <span className="font-mono font-bold text-sm text-[#0B1F3A]">
                  {lookupResult.ticketId}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    lookupResult.status === "Resolved"
                      ? "bg-emerald-100 text-emerald-900"
                      : lookupResult.status === "In Review"
                      ? "bg-amber-100 text-amber-900"
                      : "bg-maroon-50 text-[#7A1C1C]"
                  }`}
                >
                  {translateCategory(lookupResult.status, lang)}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700">
                <p>
                  <strong className="text-[#0B1F3A]">{gf.studentLabel}</strong>{" "}
                  {lookupResult.studentName}
                </p>
                <p>
                  <strong className="text-[#0B1F3A]">{gf.catLabel}</strong>{" "}
                  {translateCategory(lookupResult.category, lang)}
                </p>
                <p>
                  <strong className="text-[#0B1F3A]">{gf.loggedLabel}</strong>{" "}
                  {formatDateLocale(lookupResult.createdAt, lang)}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
