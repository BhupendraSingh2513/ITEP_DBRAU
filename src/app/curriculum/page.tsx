import React from "react";
import { seedDatabase } from "@/lib/ensure-seeded";
import { SEED_SYLLABUS } from "@/lib/seed-data";
import { Syllabus } from "@/models/Syllabus";
import { SyllabusRecord } from "@/components/curriculum/SyllabiHub";
import { CurriculumPageClient } from "@/components/curriculum/CurriculumPageClient";

export const dynamic = "force-dynamic";

export default async function CurriculumPage() {
  let syllabi: SyllabusRecord[] = [];
  try {
    await seedDatabase(false);
    const docs = await Syllabus.find()
      .sort({ programme: 1, semester: 1 })
      .lean();
    syllabi = docs.map((s) => ({
      _id: String(s._id),
      programme: s.programme,
      semester: s.semester,
      title: s.title,
      nepCategory: s.nepCategory,
      credits: s.credits,
      pdfUrl: s.pdfUrl,
    }));
  } catch (err) {
    console.error("CurriculumPage syllabus error:", err);
  }

  if (syllabi.length === 0) {
    syllabi = SEED_SYLLABUS.map((s, idx) => ({
      _id: `fallback-syl-${idx}`,
      programme: s.programme as SyllabusRecord["programme"],
      semester: s.semester,
      title: s.title,
      nepCategory: s.nepCategory,
      credits: s.credits,
      pdfUrl: s.pdfUrl,
    }));
  }

  return <CurriculumPageClient syllabi={syllabi} />;
}
