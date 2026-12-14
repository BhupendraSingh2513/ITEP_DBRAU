import mongoose, { Schema, Document, Model } from "mongoose";

export interface IGrievance extends Document {
  ticketId: string;
  studentName: string;
  enrollmentOrRollNo: string;
  email: string;
  phone: string;
  category:
    | "Academic"
    | "Anti-Ragging"
    | "Infrastructure"
    | "Scholarship"
    | "Examination"
    | "Other";
  message: string;
  status: "Pending" | "In Review" | "Resolved";
  adminRemarks?: string;
  createdAt: Date;
}

const GrievanceSchema = new Schema<IGrievance>({
  ticketId: { type: String, required: true, unique: true },
  studentName: { type: String, required: true, trim: true },
  enrollmentOrRollNo: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  category: {
    type: String,
    enum: [
      "Academic",
      "Anti-Ragging",
      "Infrastructure",
      "Scholarship",
      "Examination",
      "Other",
    ],
    required: true,
  },
  message: { type: String, required: true },
  status: {
    type: String,
    enum: ["Pending", "In Review", "Resolved"],
    default: "Pending",
  },
  adminRemarks: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now },
});

GrievanceSchema.index({ createdAt: -1 });

export const Grievance: Model<IGrievance> =
  mongoose.models.Grievance ||
  mongoose.model<IGrievance>("Grievance", GrievanceSchema);
