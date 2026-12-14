import React from "react";
import { seedDatabase } from "@/lib/ensure-seeded";
import { SEED_FACULTY } from "@/lib/seed-data";
import { Faculty } from "@/models/Faculty";
import { FacultyRecord } from "@/components/faculty/FacultyDirectory";
import { FacultyPageClient } from "@/components/faculty/FacultyPageClient";

export const dynamic = "force-dynamic";

export default async function FacultyInfrastructurePage() {
  let faculty: FacultyRecord[] = [];
  try {
    await seedDatabase(false);
    const docs = await Faculty.find().sort({ order: 1, name: 1 }).lean();
    faculty = docs.map((f) => ({
      _id: String(f._id),
      name: f.name,
      designation: f.designation,
      stream: f.stream,
      qualifications: f.qualifications,
      specialization: f.specialization,
      email: f.email,
      imageUrl: f.imageUrl,
    }));
  } catch (err) {
    console.error("FacultyInfrastructurePage error:", err);
  }

  if (faculty.length === 0) {
    faculty = SEED_FACULTY.map((f, idx) => ({
      _id: `fallback-fac-${idx}`,
      name: f.name,
      designation: f.designation,
      stream: f.stream as FacultyRecord["stream"],
      qualifications: f.qualifications,
      specialization: f.specialization,
      email: f.email,
      imageUrl: f.imageUrl,
    }));
  }

  return <FacultyPageClient faculty={faculty} />;
}
