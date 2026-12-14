import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Disclosure } from "@/models/Disclosure";
import { requireAdminAuth } from "@/lib/auth";
import { disclosureSchema } from "@/lib/validations";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const category = req.nextUrl.searchParams.get("category");
    const filter = category && category !== "All" ? { category } : {};
    const list = await Disclosure.find(filter).sort({ issueDate: -1 }).lean();
    return NextResponse.json({ data: list });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch disclosures" },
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
    const parsed = disclosureSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const doc = await Disclosure.create({
      ...parsed.data,
      issueDate: new Date(parsed.data.issueDate),
    });
    revalidatePath("/about");
    return NextResponse.json({ data: doc }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create disclosure" },
      { status: 500 }
    );
  }
}
