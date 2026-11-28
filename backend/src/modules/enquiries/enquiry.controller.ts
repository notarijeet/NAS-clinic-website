import type { NextFunction, Request, Response } from "express";
import { isDatabaseConnected } from "../../config/db";
import { AppError } from "../../utils/AppError";
import { EnquiryModel } from "./enquiry.model";
import type { CreateEnquiryInput } from "./enquiry.schema";

export async function createEnquiry(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!isDatabaseConnected()) {
      throw new AppError(
        "Database service is currently unavailable. Please contact the clinic via WhatsApp.",
        503,
        "DATABASE_UNAVAILABLE"
      );
    }

    const payload = req.body as CreateEnquiryInput;
    const enquiry = await EnquiryModel.create(payload);

    res.status(201).json({
      success: true,
      data: {
        id: enquiry._id.toString(),
        createdAt: enquiry.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
}
