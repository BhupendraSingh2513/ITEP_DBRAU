import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Syllabus } from "@/models/Syllabus";
import { requireAdminAuth } from "@/lib/auth";
import { syllabusSchema } from "@/lib/validations";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const programme = req.nextUrl.searchParams.get("programme");
    const semester = req.nextUrl.searchParams.get("semester");

    const filter: Record<string, unknown> = {};
    if (programme && programme !== "All") filter.programme = programme;
    if (semester && semester !== "All") filter.semester = Number(semester);

    const list = await Syllabus.find(filter)
      .sort({ programme: 1, semester: 1 })
      .lean();
    return NextResponse.json({ data: list });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch syllabi" },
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

    const doc = await Syllabus.create(parsed.data);
    revalidatePath("/curriculum");
    return NextResponse.json({ data: doc }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create syllabus" },
      { status: 500 }
    );
  }
}
