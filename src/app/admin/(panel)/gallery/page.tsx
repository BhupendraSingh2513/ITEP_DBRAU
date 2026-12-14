import React from "react";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { GalleryItem } from "@/models/GalleryItem";
import { GalleryManager, AdminGalleryItem } from "@/components/admin/GalleryManager";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  let items: AdminGalleryItem[] = [];
  try {
    await connectDB();
    const docs = await GalleryItem.find().sort({ date: -1 }).lean();
    items = docs.map((g) => ({
      _id: String(g._id),
      title: g.title,
      category: g.category,
      date: new Date(g.date).toISOString(),
      imageUrl: g.imageUrl,
      caption: g.caption,
    }));
  } catch (err) {
    console.error("AdminGalleryPage DB fallback:", err);
  }

  return <GalleryManager initialItems={items} />;
}
