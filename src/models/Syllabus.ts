import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISyllabus extends Document {
  programme: "B.A. B.Ed." | "B.Sc. B.Ed." | "B.Com. B.Ed.";
  semester: number;
  title: string;
  nepCategory: string;
  credits: number;
  pdfUrl: string;
}

const SyllabusSchema = new Schema<ISyllabus>(
  {
    programme: {
      type: String,
      enum: ["B.A. B.Ed.", "B.Sc. B.Ed.", "B.Com. B.Ed."],
      required: true,
    },
    semester: { type: Number, min: 1, max: 8, required: true },
    title: { type: String, required: true, trim: true },
    nepCategory: { type: String, required: true, trim: true },
    credits: { type: Number, required: true, default: 4 },
    pdfUrl: { type: String, required: true },
  },
  { timestamps: true }
);

SyllabusSchema.index({ programme: 1, semester: 1 });

export const Syllabus: Model<ISyllabus> =
  mongoose.models.Syllabus ||
  mongoose.model<ISyllabus>("Syllabus", SyllabusSchema);
