import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({ ok: true, db: "connected" });
  } catch (error) {
    return NextResponse.json(
      { ok: false, db: "disconnected", error: String(error) },
      { status: 500 }
    );
  }
}
