import { Router } from "express";
import { publicSubmissionLimiter } from "../../middleware/rateLimit";
import { validateBody } from "../../middleware/validate";
import { createEnquiry } from "./enquiry.controller";
import { createEnquirySchema } from "./enquiry.schema";

export const enquiryRouter = Router();

enquiryRouter.post(
  "/",
  publicSubmissionLimiter,
  validateBody(createEnquirySchema),
  createEnquiry
);
