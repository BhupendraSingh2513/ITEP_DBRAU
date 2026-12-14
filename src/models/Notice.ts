import mongoose, { Schema, Model } from "mongoose";

export interface INotice {
  title: string;
  category: "Admission" | "Scholarship" | "Exam & Timetable" | "General";
  date: Date;
  isNew: boolean;
  isPinned: boolean;
  pdfUrl: string;
  description: string;
}

const NoticeSchema = new Schema<INotice>(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["Admission", "Scholarship", "Exam & Timetable", "General"],
      required: true,
    },
    date: { type: Date, required: true, default: Date.now },
    isNew: { type: Boolean, default: true },
    isPinned: { type: Boolean, default: false },
    pdfUrl: { type: String, default: "" },
    description: { type: String, required: true },
  },
  {
    timestamps: true,
    suppressReservedKeysWarning: true,
  }
);

NoticeSchema.index({ isPinned: -1, date: -1 });

export const Notice: Model<INotice> =
  mongoose.models.Notice || mongoose.model<INotice>("Notice", NoticeSchema);
