import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Notice } from "@/models/Notice";
import { requireAdminAuth } from "@/lib/auth";
import { noticeSchema } from "@/lib/validations";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = req.nextUrl;
    const category = searchParams.get("category");
    const q = searchParams.get("q");
    const pinnedOnly = searchParams.get("pinned") === "true";

    const filter: Record<string, unknown> = {};
    if (category && category !== "All") {
      filter.category = category;
    }
    if (pinnedOnly) {
      filter.isPinned = true;
    }
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
      ];
    }

    const notices = await Notice.find(filter)
      .sort({ isPinned: -1, date: -1 })
      .lean();
    return NextResponse.json({ data: notices });
  } catch (error) {
    console.error("GET /api/notices error:", error);
    return NextResponse.json(
      { error: "Failed to fetch notices" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const authError = await requireAdminAuth();
  if (authError) return authError;

  try {
    await connectDB();
    const body = await req.json();
    const normalized = {
      ...body,
      isNewNotice: body.isNew ?? body.isNewNotice ?? true,
    };
    const parsed = noticeSchema.safeParse(normalized);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const notice = await Notice.create({
      title: parsed.data.title,
      category: parsed.data.category,
      date: parsed.data.date ? new Date(parsed.data.date) : new Date(),
      isNew: parsed.data.isNewNotice ?? true,
      isPinned: parsed.data.isPinned ?? false,
      pdfUrl: parsed.data.pdfUrl || "",
      description: parsed.data.description,
    });

    revalidatePath("/");
    revalidatePath("/student-corner");
    return NextResponse.json({ data: notice }, { status: 201 });
  } catch (error) {
    console.error("POST /api/notices error:", error);
    return NextResponse.json(
      { error: "Failed to create notice" },
      { status: 500 }
    );
  }
}
