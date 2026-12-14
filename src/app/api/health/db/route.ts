import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();

    const readyState = mongoose.connection.readyState;
    const db = mongoose.connection.db;

    if (readyState !== 1 || !db) {
      return NextResponse.json(
        {
          connected: false,
          readyState,
          error: "Mongoose connection is not in readyState 1 (connected).",
        },
        { status: 500 }
      );
    }

    await db.admin().ping();

    return NextResponse.json({
      connected: true,
      readyState,
      database: mongoose.connection.name,
      host: mongoose.connection.host,
    });
  } catch (error) {
    const err = error as Error & { code?: string | number };
    return NextResponse.json(
      {
        connected: false,
        readyState: mongoose.connection.readyState,
        error: err.message || "Unknown MongoDB connection error",
        name: err.name || "Error",
        code: err.code ?? null,
      },
      { status: 500 }
    );
  }
}
