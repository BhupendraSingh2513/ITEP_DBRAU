import { NextRequest, NextResponse } from "next/server";
import { seedDatabase } from "@/lib/ensure-seeded";

export async function GET(req: NextRequest) {
  try {
    const force = req.nextUrl.searchParams.get("force") === "true";
    const counts = await seedDatabase(force);
    return NextResponse.json({
      success: true,
      message: "DBRAU ITEP database seeded successfully",
      counts,
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to seed database" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  return GET(req);
}
