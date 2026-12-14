"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useLanguage, Language } from "@/context/LanguageContext";

export type FontScale = "sm" | "md" | "lg";
export type { Language };

interface AccessibilityContextValue {
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue>({
  fontScale: "md",
  setFontScale: () => {},
});

export function AccessibilityProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [fontScale, setFontScale] = useState<FontScale>("md");

  useEffect(() => {
    document.documentElement.setAttribute("data-font-scale", fontScale);
  }, [fontScale]);

  return (
    <AccessibilityContext.Provider value={{ fontScale, setFontScale }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const a11y = useContext(AccessibilityContext);
  const { lang, setLang, toggleLang } = useLanguage();
  return {
    ...a11y,
    lang,
    setLang,
    toggleLang,
  };
}
