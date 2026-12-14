import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Inquiry } from "@/models/Inquiry";
import { isAdminAuthenticated } from "@/lib/auth";
import { inquirySchema } from "@/lib/validations";

function generateReferenceNo(): string {
  const num = crypto.randomInt(1000, 9999);
  return `DBRAU-INQ-2026-${num}`;
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    await connectDB();
    const list = await Inquiry.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ data: list });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch inquiries" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const raw = await req.json();

    // Support both new fields (fullName, streamInterest, applicantType) and legacy aliases
    const normalized = {
      fullName: raw.fullName || raw.name || "",
      email: raw.email || "",
      phone: raw.phone || "",
      applicantType: raw.applicantType || "10+2 Student",
      streamInterest: raw.streamInterest || raw.programmeInterest || "General Query",
      subject: raw.subject || "",
      message: raw.message || "",
    };

    const parsed = inquirySchema.safeParse(normalized);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }

    let referenceNo = generateReferenceNo();
    while (await Inquiry.exists({ referenceNo })) {
      referenceNo = generateReferenceNo();
    }

    const doc = await Inquiry.create({
      ...parsed.data,
      name: parsed.data.fullName,
      programmeInterest: parsed.data.streamInterest,
      referenceNo,
      status: "New",
    });

    return NextResponse.json(
      { success: true, referenceNo: doc.referenceNo, data: doc },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/inquiries error:", error);
    return NextResponse.json(
      { error: "Failed to submit inquiry" },
      { status: 500 }
    );
  }
}
