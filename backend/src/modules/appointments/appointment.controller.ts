import type { NextFunction, Request, Response } from "express";
import { isDatabaseConnected } from "../../config/db";
import { AppError } from "../../utils/AppError";
import { generateBookingReference } from "../../utils/bookingRef";
import { AppointmentModel } from "./appointment.model";
import type { CreateAppointmentInput } from "./appointment.schema";

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: number }).code === 11000
  );
}

export async function createAppointment(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!isDatabaseConnected()) {
      throw new AppError(
        "Database service is currently unavailable. Please confirm your appointment via WhatsApp.",
        503,
        "DATABASE_UNAVAILABLE"
      );
    }

    const payload = req.body as CreateAppointmentInput;
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      const bookingReference = generateBookingReference();
      try {
        const appointment = await AppointmentModel.create({
          ...payload,
          bookingReference,
        });

        res.status(201).json({
          success: true,
          data: {
            bookingReference: appointment.bookingReference,
            status: appointment.status,
            service: appointment.service,
            mode: appointment.mode,
            preferredDate: appointment.preferredDate,
            preferredTime: appointment.preferredTime,
            reminderOptIn: appointment.reminderOptIn,
            createdAt: appointment.createdAt,
          },
        });
        return;
      } catch (error) {
        if (isDuplicateKeyError(error) && attempt < maxAttempts) {
          continue;
        }
        throw error;
      }
    }
  } catch (error) {
    next(error);
  }
}

export async function getAppointmentByReference(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!isDatabaseConnected()) {
      throw new AppError(
        "Database service is currently unavailable.",
        503,
        "DATABASE_UNAVAILABLE"
      );
    }

    const rawReference = String(req.params.reference ?? "").trim().toUpperCase();
    if (!/^NAS-\d{7}$/.test(rawReference)) {
      throw new AppError(
        "Invalid booking reference format.",
        400,
        "INVALID_REFERENCE"
      );
    }

    const appointment = await AppointmentModel.findOne({
      bookingReference: rawReference,
    })
      .select("bookingReference status service mode preferredDate preferredTime reminderOptIn createdAt -_id")
      .lean();

    if (!appointment) {
      throw new AppError(
        "No appointment found for that booking reference.",
        404,
        "APPOINTMENT_NOT_FOUND"
      );
    }

    res.status(200).json({
      success: true,
      data: appointment,
    });
  } catch (error) {
    next(error);
  }
}
