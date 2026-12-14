import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Syllabus } from "@/models/Syllabus";
import { requireAdminAuth } from "@/lib/auth";
import { syllabusSchema } from "@/lib/validations";

async function updateSyllabus(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authError = await requireAdminAuth();
  if (authError) return authError;

  try {
    await connectDB();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = syllabusSchema.safeParse({
      ...body,
      semester: Number(body.semester),
      credits: Number(body.credits),
    });
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const updated = await Syllabus.findByIdAndUpdate(id, parsed.data, {
      new: true,
    });
    if (!updated) {
      return NextResponse.json(
        { error: "Syllabus not found" },
        { status: 404 }
      );
    }
    revalidatePath("/curriculum");
    return NextResponse.json({ data: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update syllabus" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return updateSyllabus(req, context);
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return updateSyllabus(req, context);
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
    const deleted = await Syllabus.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Syllabus not found" },
        { status: 404 }
      );
    }
    revalidatePath("/curriculum");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete syllabus" },
      { status: 500 }
    );
  }
}
