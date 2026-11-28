import type { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import { AppError } from "../../utils/AppError";
import {
  APPOINTMENT_STATUSES,
  AppointmentModel,
} from "../appointments/appointment.model";
import { CONSULTATION_MODES } from "../appointments/appointment.schema";
import { EnquiryModel } from "../enquiries/enquiry.model";
import { AuditLogModel } from "./auditLog.model";
import {
  ENQUIRY_STATUSES,
  type UpdateAppointmentStatusInput,
  type UpdateEnquiryStatusInput,
} from "./admin.schema";

function getTodayIST(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}

function parsePagination(query: Request["query"]) {
  const pageRaw = Number(query.page ?? 1);
  const limitRaw = Number(query.limit ?? 20);
  const page = Number.isFinite(pageRaw) && pageRaw >= 1 ? Math.floor(pageRaw) : 1;
  const limit =
    Number.isFinite(limitRaw) && limitRaw >= 1 && limitRaw <= 100
      ? Math.floor(limitRaw)
      : 20;
  return { page, limit, skip: (page - 1) * limit };
}

export async function getDashboardStats(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const todayIST = getTodayIST();

    const [
      totalAppointments,
      pendingAppointments,
      confirmedAppointments,
      todaysAppointments,
      newEnquiries,
    ] = await Promise.all([
      AppointmentModel.countDocuments(),
      AppointmentModel.countDocuments({ status: "pending" }),
      AppointmentModel.countDocuments({ status: "confirmed" }),
      AppointmentModel.countDocuments({ preferredDate: todayIST }),
      EnquiryModel.countDocuments({ status: "new" }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalAppointments,
        pendingAppointments,
        confirmedAppointments,
        todaysAppointments,
        newEnquiries,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function listAppointments(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = {};

    const statusParam = req.query.status as string | undefined;
    if (
      statusParam &&
      (APPOINTMENT_STATUSES as readonly string[]).includes(statusParam)
    ) {
      filter.status = statusParam;
    }

    const modeParam = req.query.mode as string | undefined;
    if (
      modeParam &&
      (CONSULTATION_MODES as readonly string[]).includes(modeParam)
    ) {
      filter.mode = modeParam;
    }

    const [items, total] = await Promise.all([
      AppointmentModel.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      AppointmentModel.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: {
        items,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.max(1, Math.ceil(total / limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function updateAppointmentStatus(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = String(req.params.id ?? "");
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError("Invalid appointment ID.", 400, "INVALID_ID");
    }

    const { status } = req.body as UpdateAppointmentStatusInput;
    const updated = await AppointmentModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();

    if (!updated) {
      throw new AppError("Appointment not found.", 404, "NOT_FOUND");
    }

    await AuditLogModel.create({
      adminId: req.admin!.id,
      action: "UPDATE_APPOINTMENT_STATUS",
      resource: "appointments",
      resourceId: id,
      details: {
        bookingReference: updated.bookingReference,
        status,
      },
    });

    res.status(200).json({
      success: true,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
}

export async function listEnquiries(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = {};

    const statusParam = req.query.status as string | undefined;
    if (
      statusParam &&
      (ENQUIRY_STATUSES as readonly string[]).includes(statusParam)
    ) {
      filter.status = statusParam;
    }

    const [items, total] = await Promise.all([
      EnquiryModel.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      EnquiryModel.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: {
        items,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.max(1, Math.ceil(total / limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function updateEnquiryStatus(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = String(req.params.id ?? "");
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError("Invalid enquiry ID.", 400, "INVALID_ID");
    }

    const { status } = req.body as UpdateEnquiryStatusInput;
    const updated = await EnquiryModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();

    if (!updated) {
      throw new AppError("Enquiry not found.", 404, "NOT_FOUND");
    }

    await AuditLogModel.create({
      adminId: req.admin!.id,
      action: "UPDATE_ENQUIRY_STATUS",
      resource: "enquiries",
      resourceId: id,
      details: { status },
    });

    res.status(200).json({
      success: true,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
}
