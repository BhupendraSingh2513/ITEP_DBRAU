import { connectDB } from "@/lib/mongodb";
import { Notice } from "@/models/Notice";
import { Faculty } from "@/models/Faculty";
import { Syllabus } from "@/models/Syllabus";
import { Disclosure } from "@/models/Disclosure";
import { GalleryItem } from "@/models/GalleryItem";
import { Grievance } from "@/models/Grievance";
import {
  SEED_NOTICES,
  SEED_FACULTY,
  SEED_SYLLABUS,
  SEED_DISCLOSURES,
  SEED_GALLERY,
  SEED_GRIEVANCES,
} from "@/lib/seed-data";

export async function seedDatabase(force = false) {
  await connectDB();

  const results: Record<string, number> = {};

  if (force || (await Notice.countDocuments()) === 0) {
    if (force) await Notice.deleteMany({});
    const docs = await Notice.insertMany(SEED_NOTICES);
    results.notices = docs.length;
  } else {
    results.notices = await Notice.countDocuments();
  }

  if (force || (await Faculty.countDocuments()) === 0) {
    if (force) await Faculty.deleteMany({});
    const docs = await Faculty.insertMany(SEED_FACULTY);
    results.faculty = docs.length;
  } else {
    results.faculty = await Faculty.countDocuments();
  }

  if (force || (await Syllabus.countDocuments()) === 0) {
    if (force) await Syllabus.deleteMany({});
    const docs = await Syllabus.insertMany(SEED_SYLLABUS);
    results.syllabus = docs.length;
  } else {
    results.syllabus = await Syllabus.countDocuments();
  }

  if (force || (await Disclosure.countDocuments()) === 0) {
    if (force) await Disclosure.deleteMany({});
    const docs = await Disclosure.insertMany(SEED_DISCLOSURES);
    results.disclosures = docs.length;
  } else {
    results.disclosures = await Disclosure.countDocuments();
  }

  if (force || (await GalleryItem.countDocuments()) === 0) {
    if (force) await GalleryItem.deleteMany({});
    const docs = await GalleryItem.insertMany(SEED_GALLERY);
    results.gallery = docs.length;
  } else {
    results.gallery = await GalleryItem.countDocuments();
  }

  if (force || (await Grievance.countDocuments()) === 0) {
    if (force) await Grievance.deleteMany({});
    const docs = await Grievance.insertMany(SEED_GRIEVANCES);
    results.grievances = docs.length;
  } else {
    results.grievances = await Grievance.countDocuments();
  }

  return results;
}
