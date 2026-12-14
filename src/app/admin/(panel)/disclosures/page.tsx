import React from "react";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Disclosure } from "@/models/Disclosure";
import {
  DisclosuresManager,
  AdminDisclosure,
} from "@/components/admin/DisclosuresManager";

export const dynamic = "force-dynamic";

export default async function AdminDisclosuresPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  let items: AdminDisclosure[] = [];
  try {
    await connectDB();
    const docs = await Disclosure.find().sort({ issueDate: -1 }).lean();
    items = docs.map((d) => ({
      _id: String(d._id),
      title: d.title,
      category: d.category,
      referenceNo: d.referenceNo,
      issueDate: new Date(d.issueDate).toISOString(),
      pdfUrl: d.pdfUrl,
    }));
  } catch (err) {
    console.error("AdminDisclosuresPage DB fallback:", err);
  }

  return <DisclosuresManager initialItems={items} />;
}
