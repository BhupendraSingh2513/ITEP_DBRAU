import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <div className="w-14 h-14 mx-auto rounded-full bg-navy-50 text-navy flex items-center justify-center mb-5">
        <BookOpen className="w-7 h-7 text-gold" />
      </div>
      <h1 className="font-serif text-3xl font-bold text-navy">
        Page Not Found (404)
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        The requested DBRAU ITEP portal page could not be located.
      </p>
      <Link
        href="/"
        className="inline-block mt-6 px-6 py-2.5 rounded-lg bg-maroon text-white text-sm font-semibold hover:bg-maroon-900"
      >
        Back to Home
      </Link>
    </div>
  );
}
