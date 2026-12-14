import React from "react";
import { seedDatabase } from "@/lib/ensure-seeded";
import { SEED_NOTICES } from "@/lib/seed-data";
import { Notice } from "@/models/Notice";
import { HeroBanner } from "@/components/home/HeroBanner";
import { HighlightTicker } from "@/components/home/HighlightTicker";
import { ProgramSnapshot } from "@/components/home/ProgramSnapshot";
import { StreamsExplorer } from "@/components/home/StreamsExplorer";
import { JourneyRoadmap } from "@/components/home/JourneyRoadmap";
import { LeadershipSection } from "@/components/home/LeadershipSection";
import {
  NoticesAndFacilitiesPreview,
  NoticePreview,
} from "@/components/home/NoticesAndFacilitiesPreview";
import { InfrastructurePreview } from "@/components/home/InfrastructurePreview";
import { HomeFaqAccordion } from "@/components/home/HomeFaqAccordion";
import { ConversionBanner } from "@/components/home/ConversionBanner";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let pinnedNotices: { _id: string; title: string; category: string }[] = [];
  let latestNotices: NoticePreview[] = [];

  try {
    await seedDatabase(false);
    const [pinnedDocs, latestDocs] = await Promise.all([
      Notice.find({ isPinned: true }).sort({ date: -1 }).lean(),
      Notice.find().sort({ isPinned: -1, date: -1 }).limit(6).lean(),
    ]);

    pinnedNotices = pinnedDocs.map((d) => ({
      _id: String(d._id),
      title: d.title,
      category: d.category,
    }));

    latestNotices = latestDocs.map((d) => ({
      _id: String(d._id),
      title: d.title,
      category: d.category,
      date: new Date(d.date).toISOString(),
      isNew: d.isNew,
      pdfUrl: d.pdfUrl,
    }));
  } catch (err) {
    console.error("HomePage DB load fallback:", err);
  }

  // Graceful fallback if DB is temporarily unreachable or empty
  if (pinnedNotices.length === 0) {
    pinnedNotices = SEED_NOTICES.filter((n) => n.isPinned).map((n, idx) => ({
      _id: `fallback-pin-${idx}`,
      title: n.title,
      category: n.category,
    }));
  }

  if (latestNotices.length === 0) {
    latestNotices = SEED_NOTICES.slice(0, 6).map((n, idx) => ({
      _id: `fallback-notice-${idx}`,
      title: n.title,
      category: n.category,
      date: n.date.toISOString(),
      isNew: n.isNew,
      pdfUrl: n.pdfUrl,
    }));
  }

  return (
    <div>
      <HeroBanner />
      <HighlightTicker notices={pinnedNotices} />
      <ProgramSnapshot />
      <StreamsExplorer />
      <JourneyRoadmap />
      <LeadershipSection />
      <NoticesAndFacilitiesPreview notices={latestNotices} />
      <InfrastructurePreview />
      <HomeFaqAccordion />
      <ConversionBanner />
    </div>
  );
}
