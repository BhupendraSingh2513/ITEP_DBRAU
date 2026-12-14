import { commonTranslations } from "./translations-parts/common";
import { homeAboutTranslations } from "./translations-parts/homeAbout";
import { programmesAdmissionsTranslations } from "./translations-parts/programmesAdmissions";
import { curriculumFacultyTranslations } from "./translations-parts/curriculumFaculty";
import { studentContactTranslations } from "./translations-parts/studentContact";

export const translations = {
  en: {
    ...commonTranslations.en,
    ...homeAboutTranslations.en,
    ...programmesAdmissionsTranslations.en,
    ...curriculumFacultyTranslations.en,
    ...studentContactTranslations.en,
  },
  hi: {
    ...commonTranslations.hi,
    ...homeAboutTranslations.hi,
    ...programmesAdmissionsTranslations.hi,
    ...curriculumFacultyTranslations.hi,
    ...studentContactTranslations.hi,
  },
};

export type Lang = "en" | "hi";
export type TranslationDict = typeof translations.en;

export function translateCategory(
  value: string,
  lang: Lang
): string {
  return translations[lang].categories[value] || value;
}

export function formatDateLocale(dateInput: string, lang: Lang): string {
  return new Date(dateInput).toLocaleDateString(
    lang === "hi" ? "hi-IN" : "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
}
