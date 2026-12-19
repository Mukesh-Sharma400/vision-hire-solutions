import { Router } from "express";
import { ROLES } from "../models/User.js";
import { requireRole } from "../middleware/auth.js";
import { HttpError } from "../middleware/errors.js";
import { Application } from "../models/Application.js";
import { Company } from "../models/Company.js";
import { Resume } from "../models/Resume.js";

export const resumeRoutes = Router();

// Open to its owner, admins, and companies it was sent to
const canRead = async (user, resume) => {
  if (user.role === "admin" || resume.owner.equals(user._id)) return true;
  if (user.role !== "company") return false;
  const company = await Company.findOne({ owner: user.id });
  return Boolean(
    company &&
      (await Application.exists({
        resume: resume._id,
        company: company._id,
        status: { $ne: "withdrawn" },
      }))
  );
};

resumeRoutes.get("/:id", requireRole(...ROLES), async (req, res) => {
  const resume = await Resume.findById(req.params.id).select("+data");
  // The same answer either way, so nobody can find out which resumes exist
  if (!resume || !(await canRead(req.user, resume))) {
    throw new HttpError(404, "Resume not found.");
  }
  res.attachment(resume.filename);
  res.type("application/pdf");
  res.send(resume.data);
});
