"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ScrollToTopButton() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 350);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={t.scrollToTop.ariaLabel}
          title={t.scrollToTop.title}
          className="fixed bottom-24 right-6 z-40 w-14 h-12 rounded-2xl bg-[#0B1F3A]/95 hover:bg-[#7A1C1C] text-white border border-[#C59B27]/50 shadow-xl backdrop-blur-md flex items-center justify-center transition-colors"
        >
          <ArrowUp className="w-5 h-5 text-[#E5B94B]" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
