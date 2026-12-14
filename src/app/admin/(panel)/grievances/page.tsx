import React from "react";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Grievance } from "@/models/Grievance";
import { Inquiry } from "@/models/Inquiry";
import {
  GrievancesManager,
  AdminGrievance,
  AdminInquiry,
} from "@/components/admin/GrievancesManager";

export const dynamic = "force-dynamic";

export default async function AdminGrievancesPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  let initialGrievances: AdminGrievance[] = [];
  let initialInquiries: AdminInquiry[] = [];

  try {
    await connectDB();
    const [grievances, inquiries] = await Promise.all([
      Grievance.find().sort({ createdAt: -1 }).lean(),
      Inquiry.find().sort({ createdAt: -1 }).lean(),
    ]);

    initialGrievances = grievances.map((g) => ({
      _id: String(g._id),
      ticketId: g.ticketId,
      studentName: g.studentName,
      enrollmentOrRollNo: g.enrollmentOrRollNo,
      email: g.email,
      phone: g.phone,
      category: g.category,
      message: g.message,
      status: g.status,
      adminRemarks: g.adminRemarks || "",
      createdAt: new Date(g.createdAt).toISOString(),
    }));

    initialInquiries = inquiries.map((i) => ({
      _id: String(i._id),
      referenceNo: i.referenceNo || "DBRAU-INQ",
      fullName: i.fullName || i.name || "Applicant",
      email: i.email,
      phone: i.phone,
      applicantType: i.applicantType || "10+2 Student",
      streamInterest:
        i.streamInterest || i.programmeInterest || "General Query",
      subject: i.subject,
      message: i.message,
      status: i.status || "New",
      createdAt: new Date(i.createdAt).toISOString(),
    }));
  } catch (err) {
    console.error("AdminGrievancesPage DB fallback:", err);
  }

  return (
    <GrievancesManager
      initialGrievances={initialGrievances}
      initialInquiries={initialInquiries}
    />
  );
}
