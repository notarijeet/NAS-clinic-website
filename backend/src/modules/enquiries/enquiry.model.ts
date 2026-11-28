import mongoose, { Schema, type Document } from "mongoose";
import { ENQUIRY_SUBJECTS } from "./enquiry.schema";

export interface IEnquiry extends Document {
  name: string;
  phone: string;
  email: string;
  subject: (typeof ENQUIRY_SUBJECTS)[number];
  message: string;
  status: "new" | "reviewed" | "resolved";
  createdAt: Date;
  updatedAt: Date;
}

const enquirySchema = new Schema<IEnquiry>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    subject: { type: String, required: true, enum: ENQUIRY_SUBJECTS },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: ["new", "reviewed", "resolved"],
      default: "new",
      index: true,
    },
  },
  { timestamps: true }
);

export const EnquiryModel = mongoose.model<IEnquiry>("Enquiry", enquirySchema);
