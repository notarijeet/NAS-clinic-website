import mongoose, { Schema, type Document } from "mongoose";

export const ADMIN_ROLES = ["clinic_admin", "super_admin"] as const;
export type AdminRole = (typeof ADMIN_ROLES)[number];

export interface IAdmin extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: AdminRole;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const adminSchema = new Schema<IAdmin>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    passwordHash: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ADMIN_ROLES,
      default: "clinic_admin",
    },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const AdminModel = mongoose.model<IAdmin>("Admin", adminSchema);
