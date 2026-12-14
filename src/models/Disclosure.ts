import mongoose, { Schema, Document, Model } from "mongoose";

export interface IDisclosure extends Document {
  title: string;
  category:
    | "NCTE Recognition"
    | "Faculty Affidavit"
    | "Land & Building"
    | "Financial Audit";
  referenceNo: string;
  issueDate: Date;
  pdfUrl: string;
}

const DisclosureSchema = new Schema<IDisclosure>(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: [
        "NCTE Recognition",
        "Faculty Affidavit",
        "Land & Building",
        "Financial Audit",
      ],
      required: true,
    },
    referenceNo: { type: String, required: true, trim: true },
    issueDate: { type: Date, required: true },
    pdfUrl: { type: String, required: true },
  },
  { timestamps: true }
);

DisclosureSchema.index({ category: 1, issueDate: -1 });

export const Disclosure: Model<IDisclosure> =
  mongoose.models.Disclosure ||
  mongoose.model<IDisclosure>("Disclosure", DisclosureSchema);
