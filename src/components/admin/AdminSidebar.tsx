"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  BookOpen,
  ChevronRight,
  Database,
  ExternalLink,
  FileCheck2,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareWarning,
  RefreshCw,
  Users,
  X,
} from "lucide-react";
import { AdminToastProvider, useAdminToast } from "./AdminToast";

export interface AdminSidebarCounts {
  notices: number;
  faculty: number;
  syllabi: number;
  disclosures: number;
  gallery: number;
  grievancesAndInquiries: number;
}

const SECTION_TITLES: Record<string, string> = {
  "/admin": "Dashboard Overview",
  "/admin/notices": "Notices & Circulars",
  "/admin/faculty": "Faculty Directory",
  "/admin/syllabi": "Curriculum & Syllabi",
  "/admin/disclosures": "NCTE Disclosures",
  "/admin/gallery": "Campus Gallery",
  "/admin/grievances": "Grievances & Inquiries",
};

function AdminShellInner({
  counts,
  dbConnected,
  dbName,
  children,
}: {
  counts: AdminSidebarCounts;
  dbConnected: boolean;
  dbName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { notify } = useAdminToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const navItems = [
    {
      label: "Dashboard Overview",
      href: "/admin",
      icon: LayoutDashboard,
      count: undefined,
    },
    {
      label: "Notices & Circulars",
      href: "/admin/notices",
      icon: Bell,
      count: counts.notices,
    },
    {
      label: "Faculty Directory",
      href: "/admin/faculty",
      icon: Users,
      count: counts.faculty,
    },
    {
      label: "Curriculum & Syllabi",
      href: "/admin/syllabi",
      icon: BookOpen,
      count: counts.syllabi,
    },
    {
      label: "NCTE Disclosures",
      href: "/admin/disclosures",
      icon: FileCheck2,
      count: counts.disclosures,
    },
    {
      label: "Campus Gallery",
      href: "/admin/gallery",
      icon: ImageIcon,
      count: counts.gallery,
    },
    {
      label: "Grievances & Inquiries",
      href: "/admin/grievances",
      icon: MessageSquareWarning,
      count: counts.grievancesAndInquiries,
    },
  ];

  const currentTitle = SECTION_TITLES[pathname] || "Admin Console";

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleSeed() {
    setSeeding(true);
    try {
      const res = await fetch("/api/admin/seed", { method: "POST" });
      if (res.ok) {
        notify("Sample academic data verified and seeded");
        router.refresh();
      } else {
        notify("Failed to seed sample data", "error");
      }
    } catch {
      notify("Network error while seeding database", "error");
    } finally {
      setSeeding(false);
    }
  }

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0B1F3A] text-white border-r border-[#C59B27]/25">
      {/* Brand Header */}
      <div className="p-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0 overflow-hidden shadow-md">
            <Image
              src="/logo.png"
              alt="DBRAU Agra Logo"
              width={48}
              height={48}
              priority
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="font-serif font-bold text-base text-white leading-tight truncate">
              DBRAU ITEP Admin
            </p>
            <span className="inline-block mt-1 px-2 py-0.5 rounded bg-[#C59B27]/20 border border-[#C59B27]/40 text-[10px] font-semibold text-[#E5B94B] tracking-wide">
              Department of Education • Agra
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav
        className="flex-1 overflow-y-auto py-4 px-3 space-y-1"
        aria-label="Admin Sidebar Navigation"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold transition-all border-l-4 ${
                isActive
                  ? "bg-white/10 text-[#E5B94B] border-[#C59B27] shadow-sm"
                  : "text-slate-200 border-transparent hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-[#E5B94B]" : "text-slate-400"
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {item.count !== undefined && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    isActive
                      ? "bg-[#C59B27] text-[#091B33]"
                      : "bg-white/10 text-slate-200"
                  }`}
                >
                  {item.count}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-white/10 space-y-2.5">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 transition-colors"
        >
          <span>View Live Website</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#E5B94B]" />
        </a>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#7A1C1C] hover:bg-[#581212] text-white text-xs font-bold border border-[#C59B27]/30 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5 text-[#E5B94B]" />
          <span>Secure Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 fixed inset-y-0 left-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/10 text-white"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Sticky Admin Header */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-navy/10 px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-navy/15 text-[#0B1F3A] hover:bg-navy-50"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
                <Link href="/admin" className="hover:text-[#7A1C1C]">
                  Admin
                </Link>
                {pathname !== "/admin" && (
                  <>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-[#7A1C1C] font-semibold">
                      {currentTitle}
                    </span>
                  </>
                )}
              </div>
              <h1 className="font-serif text-lg sm:text-xl font-bold text-[#0B1F3A] leading-tight">
                {currentTitle}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border ${
                dbConnected
                  ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                  : "bg-maroon-50 text-[#7A1C1C] border-maroon/20"
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>
                {dbConnected
                  ? `Connected • ${dbName || "dbrau_itep"}`
                  : "MongoDB Disconnected"}
              </span>
            </span>

            <button
              type="button"
              disabled={seeding}
              onClick={handleSeed}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0B1F3A] hover:bg-[#173C6B] disabled:opacity-60 text-white text-xs font-semibold transition-colors"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#E5B94B] ${
                  seeding ? "animate-spin" : ""
                }`}
              />
              <span>{seeding ? "Seeding..." : "Seed Sample Data"}</span>
            </button>
          </div>
        </header>

        <div className="flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}

export function AdminSidebarShell({
  counts,
  dbConnected,
  dbName,
  children,
}: {
  counts: AdminSidebarCounts;
  dbConnected: boolean;
  dbName: string;
  children: React.ReactNode;
}) {
  return (
    <AdminToastProvider>
      <AdminShellInner
        counts={counts}
        dbConnected={dbConnected}
        dbName={dbName}
      >
        {children}
      </AdminShellInner>
    </AdminToastProvider>
  );
}
