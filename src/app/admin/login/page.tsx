"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminId, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Authentication failed");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-alabaster">
      <div className="w-full max-w-md space-y-4">
        <div className="bg-white rounded-2xl p-8 border border-navy/10 shadow-institutional border-t-4 border-t-[#7A1C1C]">
          <div className="flex items-center gap-3.5 mb-6 pb-5 border-b border-slate-100">
            <div className="w-14 h-14 rounded-full bg-white p-0.5 shadow-sm flex items-center justify-center shrink-0 overflow-hidden">
              <Image
                src="/logo.png"
                alt="DBRAU Agra Logo"
                width={56}
                height={56}
                priority
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold text-[#0B1F3A]">
                ITEP Staff Admin Portal
              </h1>
              <p className="text-xs text-[#7A1C1C] font-semibold mt-0.5">
                DBRAU Agra — Department of Education
              </p>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-4 p-3 rounded-xl bg-maroon-50 border border-maroon/20 text-[#7A1C1C] text-xs font-medium flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-id"
                className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
              >
                Admin ID
              </label>
              <div className="relative">
                <UserCheck className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-id"
                  name="adminId"
                  type="text"
                  autoComplete="username"
                  required
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  placeholder="Enter authorized Admin ID"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-navy/15 text-sm text-[#0B1F3A] focus:border-[#C59B27] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-navy/15 text-sm text-[#0B1F3A] focus:border-[#C59B27] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B1F3A] p-1"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#173C6B] disabled:opacity-60 text-white text-sm font-semibold transition-colors shadow-sm"
            >
              {loading ? "Verifying Credentials..." : "Sign In to Dashboard"}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C59B27]" />
              <span>Authorized University Personnel Only</span>
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] hover:text-[#7A1C1C]"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Portal Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
