"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <div className="w-14 h-14 mx-auto rounded-full bg-maroon-50 text-maroon flex items-center justify-center mb-5">
        <AlertTriangle className="w-7 h-7" />
      </div>
      <h2 className="font-serif text-2xl font-bold text-navy">
        Unable to load this academic section
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        {error.message ||
          "A temporary server or database connection issue occurred. Please retry."}
      </p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy-700"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
        <Link
          href="/"
          className="px-5 py-2.5 rounded-lg border border-navy/20 text-navy text-sm font-semibold hover:bg-navy-50"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
