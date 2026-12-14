import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Disclosure } from "@/models/Disclosure";
import { requireAdminAuth } from "@/lib/auth";
import { disclosureSchema } from "@/lib/validations";

async function updateDisclosure(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authError = await requireAdminAuth();
  if (authError) return authError;

  try {
    await connectDB();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = disclosureSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const updated = await Disclosure.findByIdAndUpdate(
      id,
      {
        ...parsed.data,
        issueDate: new Date(parsed.data.issueDate),
      },
      { new: true }
    );
    if (!updated) {
      return NextResponse.json(
        { error: "Disclosure not found" },
        { status: 404 }
      );
    }
    revalidatePath("/about");
    return NextResponse.json({ data: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update disclosure" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return updateDisclosure(req, context);
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return updateDisclosure(req, context);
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
    const deleted = await Disclosure.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Disclosure not found" },
        { status: 404 }
      );
    }
    revalidatePath("/about");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete disclosure" },
      { status: 500 }
    );
  }
}
