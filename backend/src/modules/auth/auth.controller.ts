import bcrypt from "bcryptjs";
import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { isDatabaseConnected } from "../../config/db";
import { env } from "../../config/env";
import { ADMIN_COOKIE_NAME } from "../../middleware/auth";
import { AppError } from "../../utils/AppError";
import { AuditLogModel } from "../admin/auditLog.model";
import { AdminModel } from "./admin.model";
import type { LoginInput } from "./auth.schema";

const COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

export async function login(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!env.JWT_SECRET) {
      throw new AppError(
        "Server authentication is not configured (missing JWT_SECRET).",
        503,
        "AUTH_NOT_CONFIGURED"
      );
    }

    if (!isDatabaseConnected()) {
      throw new AppError(
        "Database service is currently unavailable.",
        503,
        "DATABASE_UNAVAILABLE"
      );
    }

    const { email, password } = req.body as LoginInput;

    const admin = await AdminModel.findOne({ email })
      .select("+passwordHash")
      .exec();

    if (!admin || !admin.isActive) {
      throw new AppError(
        "Invalid email or password.",
        401,
        "INVALID_CREDENTIALS"
      );
    }

    const passwordMatches = await bcrypt.compare(password, admin.passwordHash);
    if (!passwordMatches) {
      throw new AppError(
        "Invalid email or password.",
        401,
        "INVALID_CREDENTIALS"
      );
    }

    const token = jwt.sign(
      { sub: admin._id.toString(), role: admin.role },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"] }
    );

    res.cookie(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: env.NODE_ENV === "production",
      maxAge: COOKIE_MAX_AGE_MS,
      path: "/",
    });

    await AuditLogModel.create({
      adminId: admin._id,
      action: "ADMIN_LOGIN",
      resource: "auth",
      resourceId: admin._id.toString(),
    });

    res.status(200).json({
      success: true,
      data: {
        id: admin._id.toString(),
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    next(error);
  }
}

export function logout(_req: Request, res: Response): void {
  res.clearCookie(ADMIN_COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax",
    secure: env.NODE_ENV === "production",
    path: "/",
  });

  res.status(200).json({
    success: true,
    data: { loggedOut: true },
  });
}

export function getMe(req: Request, res: Response): void {
  res.status(200).json({
    success: true,
    data: req.admin,
  });
}
