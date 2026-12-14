import React from "react";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Notice } from "@/models/Notice";
import { NoticesManager, AdminNotice } from "@/components/admin/NoticesManager";

export const dynamic = "force-dynamic";

export default async function AdminNoticesPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  let items: AdminNotice[] = [];
  try {
    await connectDB();
    const docs = await Notice.find().sort({ isPinned: -1, date: -1 }).lean();
    items = docs.map((n) => ({
      _id: String(n._id),
      title: n.title,
      category: n.category,
      date: new Date(n.date).toISOString(),
      isNew: n.isNew,
      isPinned: n.isPinned,
      pdfUrl: n.pdfUrl,
      description: n.description,
    }));
  } catch (err) {
    console.error("AdminNoticesPage DB fallback:", err);
  }

  return <NoticesManager initialItems={items} />;
}
