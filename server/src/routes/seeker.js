import { Router } from "express";
import multer from "multer";
import { paginate } from "../lists.js";
import { HttpError } from "../middleware/errors.js";
import { Application } from "../models/Application.js";
import { Job } from "../models/Job.js";
import { Resume } from "../models/Resume.js";
import { User } from "../models/User.js";
import { listSchema, profileSchema } from "../schemas.js";
import { publicJobs } from "../visibility.js";

export const seekerRoutes = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
});

const profile = async (user) => {
  await user.populate("resume", "filename createdAt");
  const { name, email, phone, location, headline, skills, resume } = user;
  return { name, email, phone, location, headline, skills, resume };
};

seekerRoutes.get("/profile", async (req, res) => {
  res.json({ profile: await profile(req.user) });
});

seekerRoutes.put("/profile", async (req, res) => {
  req.user.set(profileSchema.parse(req.body));
  await req.user.save();
  res.json({ profile: await profile(req.user) });
});

seekerRoutes.put("/resume", upload.single("resume"), async (req, res) => {
  // Check the contents, because a file's name and type can say anything
  if (!req.file || req.file.buffer.subarray(0, 5).toString("latin1") !== "%PDF-") {
    throw new HttpError(400, "Choose a PDF file.");
  }
  const previous = req.user.resume;
  const resume = await Resume.create({
    owner: req.user.id,
    filename: req.file.originalname.slice(0, 120),
    data: req.file.buffer,
  });
  req.user.resume = resume.id;
  await req.user.save();

  // Keep the old one only if a company received it
  if (previous && !(await Application.exists({ resume: previous }))) {
    await Resume.deleteOne({ _id: previous });
  }
  res.json({ profile: await profile(req.user) });
});

seekerRoutes.get("/saved", async (req, res) => {
  const items = await Job.find({
    $and: [{ _id: { $in: req.user.savedJobs } }, await publicJobs()],
  })
    .select("title location type salary tags publishedAt company")
    .sort({ publishedAt: -1 })
    .populate("company", "name");
  res.json({ items });
});

seekerRoutes.put("/saved/:jobId", async (req, res) => {
  const job = await Job.exists({
    $and: [{ _id: req.params.jobId }, await publicJobs()],
  });
  if (!job) throw new HttpError(404, "This job is no longer available.");
  await User.updateOne({ _id: req.user.id }, { $addToSet: { savedJobs: job._id } });
  res.status(204).end();
});

seekerRoutes.delete("/saved/:jobId", async (req, res) => {
  await User.updateOne({ _id: req.user.id }, { $pull: { savedJobs: req.params.jobId } });
  res.status(204).end();
});

seekerRoutes.get("/applications", async (req, res) => {
  const { page } = listSchema.parse(req.query);
  res.json(
    await paginate(Application, { seeker: req.user.id }, page, (query) =>
      query
        .sort({ createdAt: -1 })
        .populate("job", "title location type status")
        .populate("company", "name")
    )
  );
});

// The application for one job, or null. Tells the job page what to show.
seekerRoutes.get("/applications/for/:jobId", async (req, res) => {
  const application = await Application.findOne({
    job: req.params.jobId,
    seeker: req.user.id,
  });
  res.json({ application });
});

seekerRoutes.post("/applications/:id/withdraw", async (req, res) => {
  const application = await Application.findOneAndUpdate(
    {
      _id: req.params.id,
      seeker: req.user.id,
      status: { $in: ["applied", "shortlisted", "interview"] },
    },
    { status: "withdrawn" },
    { returnDocument: "after" }
  );
  if (!application) {
    throw new HttpError(409, "This application can no longer be withdrawn.");
  }
  res.json({ application });
});
