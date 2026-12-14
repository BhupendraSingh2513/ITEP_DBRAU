import React from "react";
import { seedDatabase } from "@/lib/ensure-seeded";
import { SEED_DISCLOSURES } from "@/lib/seed-data";
import { Disclosure } from "@/models/Disclosure";
import { AboutPageClient } from "@/components/about/AboutPageClient";
import { DisclosureItem } from "@/components/about/DisclosuresTable";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  let disclosures: DisclosureItem[] = [];
  try {
    await seedDatabase(false);
    const docs = await Disclosure.find().sort({ issueDate: -1 }).lean();
    disclosures = docs.map((d) => ({
      _id: String(d._id),
      title: d.title,
      category: d.category,
      referenceNo: d.referenceNo,
      issueDate: new Date(d.issueDate).toISOString(),
      pdfUrl: d.pdfUrl,
    }));
  } catch (err) {
    console.error("AboutPage disclosures error:", err);
  }

  if (disclosures.length === 0) {
    disclosures = SEED_DISCLOSURES.map((d, idx) => ({
      _id: `fallback-disc-${idx}`,
      title: d.title,
      category: d.category as DisclosureItem["category"],
      referenceNo: d.referenceNo,
      issueDate: d.issueDate.toISOString(),
      pdfUrl: d.pdfUrl,
    }));
  }

  return <AboutPageClient disclosures={disclosures} />;
}
