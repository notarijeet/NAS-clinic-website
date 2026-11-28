import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { publicSubmissionLimiter } from "../../middleware/rateLimit";
import { validateBody } from "../../middleware/validate";
import { getMe, login, logout } from "./auth.controller";
import { loginSchema } from "./auth.schema";

export const authRouter = Router();

authRouter.post(
  "/login",
  publicSubmissionLimiter,
  validateBody(loginSchema),
  login
);
authRouter.post("/logout", logout);
authRouter.get("/me", requireAuth, getMe);
