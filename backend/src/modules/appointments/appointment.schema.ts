import { z } from "zod";
import { normalisePhoneDigits } from "../../utils/bookingRef";

export const APPOINTMENT_SERVICES = [
  "homoeopathy",
  "skin-aesthetics",
  "hair-care",
  "wellness",
  "online",
] as const;

export const CONSULTATION_MODES = ["in-clinic", "online"] as const;

function getTodayIST(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}

export const createAppointmentSchema = z.object({
  service: z.enum(APPOINTMENT_SERVICES, {
    errorMap: () => ({ message: "Please select a valid consultation service." }),
  }),
  mode: z.enum(CONSULTATION_MODES, {
    errorMap: () => ({ message: "Please select in-clinic or online mode." }),
  }),
  patientName: z
    .string()
    .trim()
    .min(1, "Patient full name is required.")
    .max(120, "Patient name must be 120 characters or fewer."),
  phone: z
    .string()
    .transform((val) => normalisePhoneDigits(val))
    .refine((val) => val.length === 10, {
      message: "Please provide a valid 10-digit phone number.",
    }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please provide a valid email address."),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Preferred date must be in YYYY-MM-DD format.")
    .refine((val) => val >= getTodayIST(), {
      message: "Preferred date cannot be in the past.",
    }),
  preferredTime: z
    .string()
    .trim()
    .max(20, "Preferred time must be 20 characters or fewer.")
    .optional()
    .default(""),
  reminderOptIn: z.boolean().optional().default(true),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes must be 1000 characters or fewer.")
    .optional()
    .default(""),
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;
