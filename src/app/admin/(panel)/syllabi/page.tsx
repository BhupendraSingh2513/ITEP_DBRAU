import React from "react";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Syllabus } from "@/models/Syllabus";
import { SyllabiManager, AdminSyllabus } from "@/components/admin/SyllabiManager";

export const dynamic = "force-dynamic";

export default async function AdminSyllabiPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  let items: AdminSyllabus[] = [];
  try {
    await connectDB();
    const docs = await Syllabus.find()
      .sort({ programme: 1, semester: 1 })
      .lean();
    items = docs.map((s) => ({
      _id: String(s._id),
      programme: s.programme,
      semester: s.semester,
      title: s.title,
      nepCategory: s.nepCategory,
      credits: s.credits,
      pdfUrl: s.pdfUrl,
    }));
  } catch (err) {
    console.error("AdminSyllabiPage DB fallback:", err);
  }

  return <SyllabiManager initialItems={items} />;
}
