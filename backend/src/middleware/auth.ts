import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { isDatabaseConnected } from "../config/db";
import { env } from "../config/env";
import { AdminModel, type AdminRole } from "../modules/auth/admin.model";
import { AppError } from "../utils/AppError";

export const ADMIN_COOKIE_NAME = "nas_admin_token";

export interface AuthenticatedAdmin {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
}

declare global {
  namespace Express {
    interface Request {
      admin?: AuthenticatedAdmin;
    }
  }
}

interface JwtPayload {
  sub?: string;
  role?: AdminRole;
}

export async function requireAuth(
  req: Request,
  _res: Response,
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

    const token = req.cookies?.[ADMIN_COOKIE_NAME] as string | undefined;
    if (!token) {
      throw new AppError(
        "Authentication required.",
        401,
        "UNAUTHENTICATED"
      );
    }

    let decoded: JwtPayload;
    try {
      decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    } catch {
      throw new AppError(
        "Session expired or invalid. Please sign in again.",
        401,
        "INVALID_TOKEN"
      );
    }

    if (!decoded.sub) {
      throw new AppError("Invalid authentication token.", 401, "INVALID_TOKEN");
    }

    const admin = await AdminModel.findById(decoded.sub)
      .select("name email role isActive")
      .lean();

    if (!admin || !admin.isActive) {
      throw new AppError(
        "Account not found or deactivated.",
        401,
        "ACCOUNT_INACTIVE"
      );
    }

    req.admin = {
      id: admin._id.toString(),
      name: admin.name,
      email: admin.email,
      role: admin.role,
    };

    next();
  } catch (error) {
    next(error);
  }
}

export function requireRole(...allowedRoles: AdminRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.admin) {
      next(new AppError("Authentication required.", 401, "UNAUTHENTICATED"));
      return;
    }

    if (!allowedRoles.includes(req.admin.role)) {
      next(
        new AppError(
          "You do not have permission to perform this action.",
          403,
          "FORBIDDEN"
        )
      );
      return;
    }

    next();
  };
}
