import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminAuth } from "@/lib/auth";
import { seedDatabase } from "@/lib/ensure-seeded";

export async function POST(req: NextRequest) {
  const authError = await requireAdminAuth();
  if (authError) return authError;

  try {
    const force = req.nextUrl.searchParams.get("force") === "true";
    const counts = await seedDatabase(force);
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/curriculum");
    revalidatePath("/faculty-infrastructure");
    revalidatePath("/student-corner");
    return NextResponse.json({
      success: true,
      message: "Database seeded successfully",
      counts,
    });
  } catch (error) {
    console.error("POST /api/admin/seed error:", error);
    return NextResponse.json(
      { error: "Failed to seed database" },
      { status: 500 }
    );
  }
}
