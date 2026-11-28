import { Router } from "express";
import { publicSubmissionLimiter } from "../../middleware/rateLimit";
import { validateBody } from "../../middleware/validate";
import {
  createAppointment,
  getAppointmentByReference,
} from "./appointment.controller";
import { createAppointmentSchema } from "./appointment.schema";

export const appointmentRouter = Router();

appointmentRouter.post(
  "/",
  publicSubmissionLimiter,
  validateBody(createAppointmentSchema),
  createAppointment
);

appointmentRouter.get("/:reference", getAppointmentByReference);
