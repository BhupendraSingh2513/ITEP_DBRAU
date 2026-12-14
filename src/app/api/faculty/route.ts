import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Faculty } from "@/models/Faculty";
import { requireAdminAuth } from "@/lib/auth";
import { facultySchema } from "@/lib/validations";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const stream = req.nextUrl.searchParams.get("stream");
    const q = req.nextUrl.searchParams.get("q");
    const filter: Record<string, unknown> = {};
    if (stream && stream !== "All") filter.stream = stream;
    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: "i" } },
        { specialization: { $regex: q, $options: "i" } },
        { qualifications: { $regex: q, $options: "i" } },
      ];
    }
    const faculty = await Faculty.find(filter).sort({ order: 1, name: 1 }).lean();
    return NextResponse.json({ data: faculty });
  } catch (error) {
    console.error("GET /api/faculty error:", error);
    return NextResponse.json(
      { error: "Failed to fetch faculty" },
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

    const doc = await Faculty.create(parsed.data);
    revalidatePath("/faculty-infrastructure");
    return NextResponse.json({ data: doc }, { status: 201 });
  } catch (error) {
    console.error("POST /api/faculty error:", error);
    return NextResponse.json(
      { error: "Failed to create faculty profile" },
      { status: 500 }
    );
  }
}
