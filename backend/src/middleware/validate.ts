import type { NextFunction, Request, Response } from "express";
import { ZodError, type ZodTypeAny } from "zod";
import { AppError } from "../utils/AppError";

/**
 * Validates and replaces req.body with the parsed, sanitised Zod output.
 */
export function validateBody(schema: ZodTypeAny) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        next(
          new AppError(
            "Validation failed. Please check your input fields.",
            400,
            "VALIDATION_ERROR",
            error.flatten().fieldErrors
          )
        );
        return;
      }
      next(error);
    }
  };
}
