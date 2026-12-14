import mongoose, { Schema, Document, Model } from "mongoose";

export interface IGalleryItem extends Document {
  title: string;
  category: "Workshops" | "Micro-Teaching" | "School Visits" | "Cultural";
  date: Date;
  imageUrl: string;
  caption: string;
}

const GalleryItemSchema = new Schema<IGalleryItem>(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["Workshops", "Micro-Teaching", "School Visits", "Cultural"],
      required: true,
    },
    date: { type: Date, required: true, default: Date.now },
    imageUrl: { type: String, required: true },
    caption: { type: String, required: true },
  },
  { timestamps: true }
);

GalleryItemSchema.index({ category: 1, date: -1 });

export const GalleryItem: Model<IGalleryItem> =
  mongoose.models.GalleryItem ||
  mongoose.model<IGalleryItem>("GalleryItem", GalleryItemSchema);
