import React from "react";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Faculty } from "@/models/Faculty";
import { FacultyManager, AdminFaculty } from "@/components/admin/FacultyManager";

export const dynamic = "force-dynamic";

export default async function AdminFacultyPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  let items: AdminFaculty[] = [];
  try {
    await connectDB();
    const docs = await Faculty.find().sort({ order: 1, name: 1 }).lean();
    items = docs.map((f) => ({
      _id: String(f._id),
      name: f.name,
      designation: f.designation,
      stream: f.stream,
      qualifications: f.qualifications,
      specialization: f.specialization,
      email: f.email,
      imageUrl: f.imageUrl,
      order: f.order ?? 0,
    }));
  } catch (err) {
    console.error("AdminFacultyPage DB fallback:", err);
  }

  return <FacultyManager initialItems={items} />;
}
