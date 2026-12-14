"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { TopUtilityBar } from "./TopUtilityBar";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingNcetDrawer } from "../FloatingNcetDrawer";
import { ScrollToTopButton } from "../ScrollToTopButton";
import { useLanguage } from "@/context/LanguageContext";

export function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const isAdminPanel =
    pathname.startsWith("/admin") && pathname !== "/admin/login";

  if (isAdminPanel) {
    return <main id="main-content">{children}</main>;
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-2 focus:left-2 focus:bg-gold focus:text-navy-900 focus:px-4 focus:py-2 focus:rounded-md focus:font-semibold"
      >
        {t.utilityBar.skipToContent}
      </a>
      <TopUtilityBar />
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <ScrollToTopButton />
      <FloatingNcetDrawer />
    </>
  );
}
