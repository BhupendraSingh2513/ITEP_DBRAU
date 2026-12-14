import type { Metadata } from "next";
import {
  Merriweather,
  Plus_Jakarta_Sans,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { AccessibilityProvider } from "@/components/layout/AccessibilityProvider";
import { PublicChrome } from "@/components/layout/PublicChrome";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-merriweather",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "ITEP | Department of Education — Dr. Bhimrao Ambedkar University (DBRAU), Agra",
  description:
    "Official portal for the NCTE-recognized 4-Year Integrated Teacher Education Programme (ITEP — B.A. B.Ed., B.Sc. B.Ed., B.Com. B.Ed.) at Dr. Bhimrao Ambedkar University, Agra.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-font-scale="md"
      className={`${merriweather.variable} ${plusJakarta.variable} ${notoDevanagari.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-alabaster text-navy antialiased">
        <LanguageProvider>
          <AccessibilityProvider>
            <PublicChrome>{children}</PublicChrome>
          </AccessibilityProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
