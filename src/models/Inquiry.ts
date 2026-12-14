import mongoose, { Schema, Model } from "mongoose";

export interface IInquiry {
  referenceNo: string;
  fullName: string;
  name?: string;
  email: string;
  phone: string;
  applicantType:
    | "10+2 Student"
    | "Parent / Guardian"
    | "Current ITEP Student"
    | "School / Partner Institution"
    | "Other";
  streamInterest:
    | "B.A. B.Ed."
    | "B.Sc. B.Ed."
    | "B.Com. B.Ed."
    | "General Query";
  programmeInterest?: string;
  subject: string;
  message: string;
  status: "New" | "Replied";
  createdAt: Date;
}

const InquirySchema = new Schema<IInquiry>({
  referenceNo: { type: String, required: true, unique: true },
  fullName: { type: String, required: true, trim: true },
  name: { type: String, trim: true },
  email: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  applicantType: {
    type: String,
    enum: [
      "10+2 Student",
      "Parent / Guardian",
      "Current ITEP Student",
      "School / Partner Institution",
      "Other",
    ],
    default: "10+2 Student",
  },
  streamInterest: {
    type: String,
    enum: ["B.A. B.Ed.", "B.Sc. B.Ed.", "B.Com. B.Ed.", "General Query"],
    default: "General Query",
  },
  programmeInterest: { type: String },
  subject: { type: String, required: true, trim: true },
  message: { type: String, required: true },
  status: {
    type: String,
    enum: ["New", "Replied"],
    default: "New",
  },
  createdAt: { type: Date, default: Date.now },
});

InquirySchema.index({ createdAt: -1 });

export const Inquiry: Model<IInquiry> =
  mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);
