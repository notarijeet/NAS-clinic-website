import { Router } from "express";
import { requireAuth, requireRole } from "../../middleware/auth";
import { validateBody } from "../../middleware/validate";
import {
  getDashboardStats,
  listAppointments,
  listEnquiries,
  updateAppointmentStatus,
  updateEnquiryStatus,
} from "./admin.controller";
import {
  updateAppointmentStatusSchema,
  updateEnquiryStatusSchema,
} from "./admin.schema";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireRole("clinic_admin", "super_admin"));

adminRouter.get("/dashboard", getDashboardStats);
adminRouter.get("/appointments", listAppointments);
adminRouter.patch(
  "/appointments/:id",
  validateBody(updateAppointmentStatusSchema),
  updateAppointmentStatus
);
adminRouter.get("/enquiries", listEnquiries);
adminRouter.patch(
  "/enquiries/:id",
  validateBody(updateEnquiryStatusSchema),
  updateEnquiryStatus
);
