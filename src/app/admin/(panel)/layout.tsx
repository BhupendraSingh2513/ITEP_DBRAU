import React from "react";
import { redirect } from "next/navigation";
import mongoose from "mongoose";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Notice } from "@/models/Notice";
import { Faculty } from "@/models/Faculty";
import { Syllabus } from "@/models/Syllabus";
import { Disclosure } from "@/models/Disclosure";
import { GalleryItem } from "@/models/GalleryItem";
import { Grievance } from "@/models/Grievance";
import { Inquiry } from "@/models/Inquiry";
import {
  AdminSidebarShell,
  AdminSidebarCounts,
} from "@/components/admin/AdminSidebar";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    redirect("/admin/login");
  }

  let dbConnected = false;
  let dbName = "itep_dbrau_agra";
  const counts: AdminSidebarCounts = {
    notices: 0,
    faculty: 0,
    syllabi: 0,
    disclosures: 0,
    gallery: 0,
    grievancesAndInquiries: 0,
  };

  try {
    await connectDB();
    dbConnected = mongoose.connection.readyState === 1;
    dbName = mongoose.connection.name || "itep_dbrau_agra";

    const [n, f, s, d, g, gr, inq] = await Promise.all([
      Notice.countDocuments(),
      Faculty.countDocuments(),
      Syllabus.countDocuments(),
      Disclosure.countDocuments(),
      GalleryItem.countDocuments(),
      Grievance.countDocuments(),
      Inquiry.countDocuments(),
    ]);

    counts.notices = n;
    counts.faculty = f;
    counts.syllabi = s;
    counts.disclosures = d;
    counts.gallery = g;
    counts.grievancesAndInquiries = gr + inq;
  } catch (err) {
    console.error("AdminPanelLayout DB check error:", err);
  }

  return (
    <AdminSidebarShell
      counts={counts}
      dbConnected={dbConnected}
      dbName={dbName}
    >
      {children}
    </AdminSidebarShell>
  );
}
