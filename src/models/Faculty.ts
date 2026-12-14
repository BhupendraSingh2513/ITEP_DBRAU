import mongoose, { Schema, Document, Model } from "mongoose";

export interface IFaculty extends Document {
  name: string;
  designation:
    | "Head of Department"
    | "Professor"
    | "Associate Professor"
    | "Assistant Professor";
  stream: "Education" | "Liberal Arts" | "Sciences" | "Commerce";
  qualifications: string;
  specialization: string;
  email: string;
  imageUrl: string;
  order: number;
}

const FacultySchema = new Schema<IFaculty>(
  {
    name: { type: String, required: true, trim: true },
    designation: {
      type: String,
      enum: [
        "Head of Department",
        "Professor",
        "Associate Professor",
        "Assistant Professor",
      ],
      required: true,
    },
    stream: {
      type: String,
      enum: ["Education", "Liberal Arts", "Sciences", "Commerce"],
      required: true,
    },
    qualifications: { type: String, required: true },
    specialization: { type: String, required: true },
    email: { type: String, required: true, trim: true },
    imageUrl: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

FacultySchema.index({ order: 1, name: 1 });

export const Faculty: Model<IFaculty> =
  mongoose.models.Faculty || mongoose.model<IFaculty>("Faculty", FacultySchema);
