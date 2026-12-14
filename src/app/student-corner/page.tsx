import React from "react";
import { seedDatabase } from "@/lib/ensure-seeded";
import { SEED_GALLERY, SEED_NOTICES } from "@/lib/seed-data";
import { Notice } from "@/models/Notice";
import { GalleryItem } from "@/models/GalleryItem";
import { NoticeRecord } from "@/components/student-corner/NoticeBoard";
import { GalleryRecord } from "@/components/student-corner/GalleryLightbox";
import { StudentCornerPageClient } from "@/components/student-corner/StudentCornerPageClient";

export const dynamic = "force-dynamic";

export default async function StudentCornerPage() {
  let notices: NoticeRecord[] = [];
  let gallery: GalleryRecord[] = [];

  try {
    await seedDatabase(false);
    const [noticeDocs, galleryDocs] = await Promise.all([
      Notice.find().sort({ isPinned: -1, date: -1 }).lean(),
      GalleryItem.find().sort({ date: -1 }).lean(),
    ]);

    notices = noticeDocs.map((n) => ({
      _id: String(n._id),
      title: n.title,
      category: n.category,
      date: new Date(n.date).toISOString(),
      isNew: n.isNew,
      isPinned: n.isPinned,
      pdfUrl: n.pdfUrl,
      description: n.description,
    }));

    gallery = galleryDocs.map((g) => ({
      _id: String(g._id),
      title: g.title,
      category: g.category,
      date: new Date(g.date).toISOString(),
      imageUrl: g.imageUrl,
      caption: g.caption,
    }));
  } catch (err) {
    console.error("StudentCornerPage error:", err);
  }

  if (notices.length === 0) {
    notices = SEED_NOTICES.map((n, idx) => ({
      _id: `fallback-notice-${idx}`,
      title: n.title,
      category: n.category as NoticeRecord["category"],
      date: n.date.toISOString(),
      isNew: n.isNew,
      isPinned: n.isPinned,
      pdfUrl: n.pdfUrl,
      description: n.description,
    }));
  }

  if (gallery.length === 0) {
    gallery = SEED_GALLERY.map((g, idx) => ({
      _id: `fallback-gal-${idx}`,
      title: g.title,
      category: g.category as GalleryRecord["category"],
      date: g.date.toISOString(),
      imageUrl: g.imageUrl,
      caption: g.caption,
    }));
  }

  return <StudentCornerPageClient notices={notices} gallery={gallery} />;
}
