import { z } from "zod";
import { normalisePhoneDigits } from "../../utils/bookingRef";

export const ENQUIRY_SUBJECTS = [
  "general",
  "homoeopathy",
  "aesthetics",
  "hair",
  "wellness",
  "al-beauty",
] as const;

export const createEnquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Full name is required.")
    .max(120, "Full name must be 120 characters or fewer."),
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
  subject: z.enum(ENQUIRY_SUBJECTS, {
    errorMap: () => ({ message: "Please select a valid enquiry subject." }),
  }),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
});

export type CreateEnquiryInput = z.infer<typeof createEnquirySchema>;
