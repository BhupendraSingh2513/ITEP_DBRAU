import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  createAdminToken,
  verifyAdminCredentials,
} from "@/lib/auth";

const loginSchema = z.object({
  adminId: z.string().trim().min(1, "Admin ID is required"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Admin ID and Password are required" },
        { status: 400 }
      );
    }

    const { adminId, password } = parsed.data;

    let isValid = false;
    try {
      isValid = verifyAdminCredentials(adminId, password);
    } catch (err) {
      console.error("Admin auth configuration error:", err);
      return NextResponse.json(
        { error: "Authentication service is not configured on the server" },
        { status: 500 }
      );
    }

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid Admin ID or Password" },
        { status: 401 }
      );
    }

    const token = createAdminToken(adminId);
    const response = NextResponse.json({ success: true });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
