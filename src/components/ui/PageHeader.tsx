import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
  badge?: string;
}

export function PageHeader({
  title,
  subtitle,
  breadcrumb,
  badge,
}: PageHeaderProps) {
  return (
    <section className="relative bg-navy text-white overflow-hidden border-b-4 border-gold">
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, #C59B27 0%, transparent 45%), radial-gradient(circle at 85% 75%, #7A1C1C 0%, transparent 45%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-slate-300 mb-4"
        >
          <Link href="/" className="hover:text-gold transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
          <span className="text-gold font-medium">{breadcrumb}</span>
        </nav>

        {badge && (
          <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-gold/15 text-gold border border-gold/40">
            {badge}
          </span>
        )}

        <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-white max-w-3xl">
          {title}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
