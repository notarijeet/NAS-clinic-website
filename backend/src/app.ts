import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { isDatabaseConnected } from "./config/db";
import { env } from "./config/env";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";
import { adminRouter } from "./modules/admin/admin.routes";
import { appointmentRouter } from "./modules/appointments/appointment.routes";
import { authRouter } from "./modules/auth/auth.routes";
import { enquiryRouter } from "./modules/enquiries/enquiry.routes";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.corsOrigins,
      credentials: true,
    })
  );
  app.use(cookieParser());
  app.use(express.json({ limit: "100kb" }));

  app.get("/api/health", (_req, res) => {
    res.status(200).json({
      status: "ok",
      timestamp: new Date().toISOString(),
      dbConnected: isDatabaseConnected(),
    });
  });

  app.use("/api/auth", authRouter);
  app.use("/api/admin", adminRouter);
  app.use("/api/enquiries", enquiryRouter);
  app.use("/api/appointments", appointmentRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
