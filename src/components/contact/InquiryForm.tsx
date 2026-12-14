"use client";

import React, { useState } from "react";
import { AlertCircle, Check, CheckCircle2, Copy, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function InquiryForm() {
  const { t } = useLanguage();
  const inf = t.contact.inquiryForm;
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    applicantType: "10+2 Student",
    streamInterest: "B.A. B.Ed.",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceNo, setReferenceNo] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatus("idle");
    setErrorMsg("");
    setReferenceNo("");
    setCopied(false);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Unable to send inquiry.");
      } else {
        setStatus("success");
        setReferenceNo(data.referenceNo || "");
        setForm({
          fullName: "",
          email: "",
          phone: "",
          applicantType: "10+2 Student",
          streamInterest: "B.A. B.Ed.",
          subject: "",
          message: "",
        });
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyRef() {
    if (!referenceNo) return;
    try {
      await navigator.clipboard.writeText(referenceNo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-6 sm:p-8 border border-navy/10 border-t-4 border-t-[#0B1F3A] shadow-institutional space-y-4"
    >
      <div>
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1F3A]">
          {inf.title}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">{inf.sub}</p>
      </div>

      {status === "error" && (
        <div className="p-3 rounded-xl bg-maroon-50 border border-maroon/20 text-[#7A1C1C] text-xs font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {status === "success" && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>{inf.successTitle}</span>
          </div>
          {referenceNo && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span>{inf.refLabel}</span>
              <strong className="font-mono text-sm bg-white px-2.5 py-1 rounded-lg border border-emerald-300 text-[#0B1F3A]">
                {referenceNo}
              </strong>
              <button
                type="button"
                onClick={handleCopyRef}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B1F3A] text-white text-[11px] font-semibold"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#E5B94B]" />
                    <span>{inf.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#E5B94B]" />
                    <span>{inf.copyRef}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
            {inf.nameLabel}
          </label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder={inf.namePh}
            className="w-full px-3.5 py-2.5 rounded-xl border border-navy/15 text-sm focus:border-[#C59B27] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
            {inf.emailLabel}
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder={inf.emailPh}
            className="w-full px-3.5 py-2.5 rounded-xl border border-navy/15 text-sm focus:border-[#C59B27] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
            {inf.phoneLabel}
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder={inf.phonePh}
            className="w-full px-3.5 py-2.5 rounded-xl border border-navy/15 text-sm focus:border-[#C59B27] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
            {inf.typeLabel}
          </label>
          <select
            value={form.applicantType}
            onChange={(e) =>
              setForm({ ...form, applicantType: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-xl border border-navy/15 text-sm bg-white focus:border-[#C59B27] focus:outline-none"
          >
            {inf.types.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
            {inf.streamLabel}
          </label>
          <select
            value={form.streamInterest}
            onChange={(e) =>
              setForm({ ...form, streamInterest: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-xl border border-navy/15 text-sm bg-white focus:border-[#C59B27] focus:outline-none"
          >
            <option value="B.A. B.Ed.">B.A. B.Ed.</option>
            <option value="B.Sc. B.Ed.">B.Sc. B.Ed.</option>
            <option value="B.Com. B.Ed.">B.Com. B.Ed.</option>
            <option value="General Query">{inf.generalQueryLabel}</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
          {inf.subjectLabel}
        </label>
        <input
          type="text"
          required
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          placeholder={inf.subjectPh}
          className="w-full px-3.5 py-2.5 rounded-xl border border-navy/15 text-sm focus:border-[#C59B27] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
          {inf.msgLabel}
        </label>
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder={inf.msgPh}
          className="w-full px-3.5 py-2.5 rounded-xl border border-navy/15 text-sm focus:border-[#C59B27] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7A1C1C] hover:bg-[#581212] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
      >
        <Send className="w-4 h-4 text-[#E5B94B]" />
        <span>{submitting ? inf.submittingBtn : inf.submitBtn}</span>
      </button>
    </form>
  );
}
