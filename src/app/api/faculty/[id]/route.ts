import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Faculty } from "@/models/Faculty";
import { requireAdminAuth } from "@/lib/auth";
import { facultySchema } from "@/lib/validations";

async function updateFaculty(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
  fullReplace: boolean
) {
  const authError = await requireAdminAuth();
  if (authError) return authError;

  try {
    await connectDB();
    const { id } = await context.params;
    const body = await req.json();

    if (fullReplace) {
      const parsed = facultySchema.safeParse({
        ...body,
        order: body.order !== undefined ? Number(body.order) : 0,
      });
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid input" },
          { status: 400 }
        );
      }
      const updated = await Faculty.findByIdAndUpdate(id, parsed.data, {
        new: true,
      });
      if (!updated) {
        return NextResponse.json(
          { error: "Faculty not found" },
          { status: 404 }
        );
      }
      revalidatePath("/faculty-infrastructure");
      return NextResponse.json({ data: updated });
    }

    const updated = await Faculty.findByIdAndUpdate(id, body, { new: true });
    if (!updated) {
      return NextResponse.json({ error: "Faculty not found" }, { status: 404 });
    }
    revalidatePath("/faculty-infrastructure");
    return NextResponse.json({ data: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update faculty" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return updateFaculty(req, context, true);
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return updateFaculty(req, context, false);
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
    const deleted = await Faculty.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Faculty not found" }, { status: 404 });
    }
    revalidatePath("/faculty-infrastructure");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete faculty" },
      { status: 500 }
    );
  }
}
