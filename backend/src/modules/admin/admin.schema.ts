import { z } from "zod";
import { APPOINTMENT_STATUSES } from "../appointments/appointment.model";

export const ENQUIRY_STATUSES = ["new", "reviewed", "resolved"] as const;

export const updateAppointmentStatusSchema = z.object({
  status: z.enum(APPOINTMENT_STATUSES, {
    errorMap: () => ({ message: "Invalid appointment status." }),
  }),
});

export const updateEnquiryStatusSchema = z.object({
  status: z.enum(ENQUIRY_STATUSES, {
    errorMap: () => ({ message: "Invalid enquiry status." }),
  }),
});

export type UpdateAppointmentStatusInput = z.infer<
  typeof updateAppointmentStatusSchema
>;
export type UpdateEnquiryStatusInput = z.infer<
  typeof updateEnquiryStatusSchema
>;
