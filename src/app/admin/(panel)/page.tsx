import React from "react";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Notice } from "@/models/Notice";
import { Faculty } from "@/models/Faculty";
import { Syllabus } from "@/models/Syllabus";
import { Disclosure } from "@/models/Disclosure";
import { GalleryItem } from "@/models/GalleryItem";
import { Grievance } from "@/models/Grievance";
import { Inquiry } from "@/models/Inquiry";
import { OverviewClient } from "@/components/admin/OverviewClient";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  let stats = {
    noticesTotal: 0,
    noticesPinned: 0,
    facultyTotal: 0,
    syllabiTotal: 0,
    disclosuresTotal: 0,
    galleryTotal: 0,
    openGrievances: 0,
    newInquiries: 0,
  };
  let initialGrievances: Array<{
    _id: string;
    ticketId: string;
    studentName: string;
    category: string;
    status: "Pending" | "In Review" | "Resolved";
    createdAt: string;
  }> = [];
  let initialNotices: Array<{
    _id: string;
    title: string;
    category: string;
    date: string;
    isPinned: boolean;
    isNew: boolean;
  }> = [];

  try {
    await connectDB();

    const [
      noticesTotal,
      noticesPinned,
      facultyTotal,
      syllabiTotal,
      disclosuresTotal,
      galleryTotal,
      openGrievances,
      newInquiries,
      recentGrievances,
      recentNotices,
    ] = await Promise.all([
      Notice.countDocuments(),
      Notice.countDocuments({ isPinned: true }),
      Faculty.countDocuments(),
      Syllabus.countDocuments(),
      Disclosure.countDocuments(),
      GalleryItem.countDocuments(),
      Grievance.countDocuments({ status: { $ne: "Resolved" } }),
      Inquiry.countDocuments({ status: { $ne: "Replied" } }),
      Grievance.find().sort({ createdAt: -1 }).limit(5).lean(),
      Notice.find().sort({ isPinned: -1, date: -1 }).limit(5).lean(),
    ]);

    stats = {
      noticesTotal,
      noticesPinned,
      facultyTotal,
      syllabiTotal,
      disclosuresTotal,
      galleryTotal,
      openGrievances,
      newInquiries,
    };

    initialGrievances = recentGrievances.map((g) => ({
      _id: String(g._id),
      ticketId: g.ticketId,
      studentName: g.studentName,
      category: g.category,
      status: g.status,
      createdAt: new Date(g.createdAt).toISOString(),
    }));

    initialNotices = recentNotices.map((n) => ({
      _id: String(n._id),
      title: n.title,
      category: n.category,
      date: new Date(n.date).toISOString(),
      isPinned: n.isPinned,
      isNew: n.isNew,
    }));
  } catch (err) {
    console.error("AdminOverviewPage DB fallback:", err);
  }

  return (
    <OverviewClient
      stats={stats}
      initialGrievances={initialGrievances}
      initialNotices={initialNotices}
    />
  );
}
