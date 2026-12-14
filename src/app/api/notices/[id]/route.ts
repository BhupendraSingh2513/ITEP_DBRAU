import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Notice } from "@/models/Notice";
import { requireAdminAuth } from "@/lib/auth";
import { noticeSchema } from "@/lib/validations";

async function updateNotice(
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
      const parsed = noticeSchema.safeParse({
        ...body,
        isNewNotice: body.isNew ?? body.isNewNotice ?? false,
      });
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid input" },
          { status: 400 }
        );
      }
      const updated = await Notice.findByIdAndUpdate(
        id,
        {
          title: parsed.data.title,
          category: parsed.data.category,
          date: parsed.data.date ? new Date(parsed.data.date) : new Date(),
          isNew: parsed.data.isNewNotice ?? false,
          isPinned: parsed.data.isPinned ?? false,
          pdfUrl: parsed.data.pdfUrl || "",
          description: parsed.data.description,
        },
        { new: true }
      );
      if (!updated) {
        return NextResponse.json({ error: "Notice not found" }, { status: 404 });
      }
      revalidatePath("/");
      revalidatePath("/student-corner");
      return NextResponse.json({ data: updated });
    }

    const updated = await Notice.findByIdAndUpdate(id, body, { new: true });
    if (!updated) {
      return NextResponse.json({ error: "Notice not found" }, { status: 404 });
    }
    revalidatePath("/");
    revalidatePath("/student-corner");
    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error("Update notice error:", error);
    return NextResponse.json(
      { error: "Failed to update notice" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return updateNotice(req, context, true);
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return updateNotice(req, context, false);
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
    const deleted = await Notice.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Notice not found" }, { status: 404 });
    }
    revalidatePath("/");
    revalidatePath("/student-corner");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/notices/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete notice" },
      { status: 500 }
    );
  }
}
