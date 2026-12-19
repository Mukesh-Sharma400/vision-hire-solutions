import cookieParser from "cookie-parser";
import express from "express";
import helmet from "helmet";
import { config } from "./config.js";
import { loadUser, requireRole } from "./middleware/auth.js";
import { handleError, HttpError } from "./middleware/errors.js";
import { adminRoutes } from "./routes/admin.js";
import { authRoutes } from "./routes/auth.js";
import { companyRoutes } from "./routes/company.js";
import { contactRoutes } from "./routes/contact.js";
import { jobRoutes } from "./routes/jobs.js";
import { resumeRoutes } from "./routes/resumes.js";
import { seekerRoutes } from "./routes/seeker.js";

export const createApp = () => {
  const app = express();
  app.set("trust proxy", config.trustProxy);
  app.use(helmet());
  app.use(express.json({ limit: "100kb" }));
  app.use(cookieParser());

  app.get("/api/health", (req, res) => res.json({ ok: true }));

  // Answers depend on who is asking, so nothing in between may store them
  app.use("/api", (req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
  });
  app.use(loadUser);

  app.use("/api/auth", authRoutes);
  app.use("/api/jobs", jobRoutes);
  app.use("/api/contact", contactRoutes);
  app.use("/api/resumes", resumeRoutes);
  app.use("/api/seeker", requireRole("seeker"), seekerRoutes);
  app.use("/api/company", requireRole("company"), companyRoutes);
  app.use("/api/admin", requireRole("admin"), adminRoutes);

  app.use((req, res, next) => next(new HttpError(404, "Not found")));
  app.use(handleError);
  return app;
};
