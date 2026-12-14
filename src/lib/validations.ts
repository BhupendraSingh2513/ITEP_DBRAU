import { z } from "zod";

export const noticeSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters"),
  category: z.enum(["Admission", "Scholarship", "Exam & Timetable", "General"]),
  date: z.string().or(z.date()).optional(),
  isNewNotice: z.boolean().optional(),
  isPinned: z.boolean().optional(),
  pdfUrl: z.string().trim().optional().default(""),
  description: z.string().trim().min(10, "Description must be at least 10 characters"),
});

export const facultySchema = z.object({
  name: z.string().trim().min(3),
  designation: z.enum([
    "Head of Department",
    "Professor",
    "Associate Professor",
    "Assistant Professor",
  ]),
  stream: z.enum(["Education", "Liberal Arts", "Sciences", "Commerce"]),
  qualifications: z.string().trim().min(2),
  specialization: z.string().trim().min(2),
  email: z.string().trim().email(),
  imageUrl: z.string().trim().optional().default(""),
  order: z.number().int().min(0).optional().default(0),
});

export const syllabusSchema = z.object({
  programme: z.enum(["B.A. B.Ed.", "B.Sc. B.Ed.", "B.Com. B.Ed."]),
  semester: z.number().int().min(1).max(8),
  title: z.string().trim().min(3),
  nepCategory: z.string().trim().min(2),
  credits: z.number().int().min(1).max(24),
  pdfUrl: z.string().trim().min(1),
});

export const disclosureSchema = z.object({
  title: z.string().trim().min(3),
  category: z.enum([
    "NCTE Recognition",
    "Faculty Affidavit",
    "Land & Building",
    "Financial Audit",
  ]),
  referenceNo: z.string().trim().min(2),
  issueDate: z.string().or(z.date()),
  pdfUrl: z.string().trim().min(1),
});

export const gallerySchema = z.object({
  title: z.string().trim().min(3),
  category: z.enum(["Workshops", "Micro-Teaching", "School Visits", "Cultural"]),
  date: z.string().or(z.date()).optional(),
  imageUrl: z.string().trim().min(1),
  caption: z.string().trim().min(5),
});

export const grievanceSchema = z.object({
  studentName: z.string().trim().min(2, "Please enter your full name"),
  enrollmentOrRollNo: z
    .string()
    .trim()
    .min(3, "Please enter a valid Enrollment or Roll Number"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{10,15}$/, "Please enter a valid 10-digit phone number"),
  category: z.enum([
    "Academic",
    "Anti-Ragging",
    "Infrastructure",
    "Scholarship",
    "Examination",
    "Other",
  ]),
  message: z
    .string()
    .trim()
    .min(15, "Please describe your grievance in at least 15 characters"),
});

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  email: z.string().trim().email("Valid email is required"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{10,15}$/, "Valid phone number is required"),
  applicantType: z.enum([
    "10+2 Student",
    "Parent / Guardian",
    "Current ITEP Student",
    "School / Partner Institution",
    "Other",
  ]),
  streamInterest: z.enum([
    "B.A. B.Ed.",
    "B.Sc. B.Ed.",
    "B.Com. B.Ed.",
    "General Query",
  ]),
  subject: z.string().trim().min(3, "Subject is required"),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
});
