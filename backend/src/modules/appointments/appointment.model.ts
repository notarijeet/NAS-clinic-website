import mongoose, { Schema, type Document } from "mongoose";
import {
  APPOINTMENT_SERVICES,
  CONSULTATION_MODES,
} from "./appointment.schema";

export const APPOINTMENT_STATUSES = [
  "pending",
  "confirmed",
  "rescheduled",
  "cancelled",
  "completed",
  "no-show",
] as const;

export interface IAppointment extends Document {
  bookingReference: string;
  service: (typeof APPOINTMENT_SERVICES)[number];
  mode: (typeof CONSULTATION_MODES)[number];
  patientName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime?: string;
  reminderOptIn?: boolean;
  notes: string;
  status: (typeof APPOINTMENT_STATUSES)[number];
  createdAt: Date;
  updatedAt: Date;
}

const appointmentSchema = new Schema<IAppointment>(
  {
    bookingReference: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    service: { type: String, required: true, enum: APPOINTMENT_SERVICES },
    mode: { type: String, required: true, enum: CONSULTATION_MODES },
    patientName: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    preferredDate: { type: String, required: true, index: true },
    preferredTime: { type: String, default: "", trim: true },
    reminderOptIn: { type: Boolean, default: true },
    notes: { type: String, default: "", trim: true, maxlength: 1000 },
    status: {
      type: String,
      enum: APPOINTMENT_STATUSES,
      default: "pending",
      index: true,
    },
  },
  { timestamps: true }
);

export const AppointmentModel = mongoose.model<IAppointment>(
  "Appointment",
  appointmentSchema
);
