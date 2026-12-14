import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Grievance } from "@/models/Grievance";
import { requireAdminAuth } from "@/lib/auth";
import { grievanceSchema } from "@/lib/validations";

function generateTicketId(): string {
  const num = crypto.randomInt(1000, 9999);
  return `DBRAU-ITEP-2026-${num}`;
}

export async function GET(req: NextRequest) {
  const ticketId = req.nextUrl.searchParams.get("ticketId");
  try {
    await connectDB();
    if (ticketId) {
      const item = await Grievance.findOne({ ticketId: ticketId.trim() })
        .select("ticketId category status adminRemarks createdAt studentName")
        .lean();
      if (!item) {
        return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
      }
      return NextResponse.json({ data: item });
    }

    const authError = await requireAdminAuth();
    if (authError) return authError;

    const list = await Grievance.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ data: list });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch grievances" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const parsed = grievanceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }

    let ticketId = generateTicketId();
    while (await Grievance.exists({ ticketId })) {
      ticketId = generateTicketId();
    }

    const doc = await Grievance.create({
      ...parsed.data,
      ticketId,
      status: "Pending",
    });

    return NextResponse.json(
      { ticketId: doc.ticketId, data: doc },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/grievances error:", error);
    return NextResponse.json(
      { error: "Failed to submit grievance" },
      { status: 500 }
    );
  }
}
