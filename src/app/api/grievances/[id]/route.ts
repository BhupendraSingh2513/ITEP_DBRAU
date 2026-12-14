import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Grievance } from "@/models/Grievance";
import { requireAdminAuth } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authError = await requireAdminAuth();
  if (authError) return authError;

  try {
    await connectDB();
    const { id } = await context.params;
    const body = (await req.json()) as {
      status?: "Pending" | "In Review" | "Resolved";
      adminRemarks?: string;
    };

    const update: Record<string, unknown> = {};
    if (body.status !== undefined) {
      if (!["Pending", "In Review", "Resolved"].includes(body.status)) {
        return NextResponse.json({ error: "Invalid status" }, { status: 400 });
      }
      update.status = body.status;
    }
    if (body.adminRemarks !== undefined) {
      update.adminRemarks = String(body.adminRemarks).trim();
    }

    const updated = await Grievance.findByIdAndUpdate(id, update, {
      new: true,
    });
    if (!updated) {
      return NextResponse.json(
        { error: "Grievance not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ data: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update grievance" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authError = await requireAdminAuth();
  if (authError) return authError;

  try {
    await connectDB();
    const { id } = await context.params;
    const deleted = await Grievance.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Grievance not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete grievance" },
      { status: 500 }
    );
  }
}
