import { Router } from "express";
import { paginate } from "../lists.js";
import { HttpError } from "../middleware/errors.js";
import { Application } from "../models/Application.js";
import { Company } from "../models/Company.js";
import { Job } from "../models/Job.js";
import { companySchema, jobSchema, listSchema, openSchema, reviewSchema } from "../schemas.js";

export const companyRoutes = Router();

// Everything below works only on the company of the person logged in
companyRoutes.use(async (req, res, next) => {
  req.company = await Company.findOne({ owner: req.user.id });
  if (!req.company) throw new HttpError(404, "Company not found.");
  next();
});

const findJob = async (req) => {
  const job = await Job.findOne({ _id: req.params.id, company: req.company.id });
  if (!job) throw new HttpError(404, "Job not found.");
  return job;
};

companyRoutes.get("/", (req, res) => res.json({ company: req.company }));

companyRoutes.put("/", async (req, res) => {
  const details = companySchema.parse(req.body);
  // A company can't be approved under one name and then take another, and one
  // that was turned down goes back to the admin once it is corrected
  if (details.name !== req.company.name || req.company.status === "rejected") {
    req.company.status = "pending";
  }
  req.company.set(details);
  await req.company.save();
  res.json({ company: req.company });
});

companyRoutes.get("/jobs", async (req, res) => {
  const { page } = listSchema.parse(req.query);
  const result = await paginate(Job, { company: req.company.id }, page, (query) =>
    query.sort({ createdAt: -1 }).lean()
  );
  const counts = await Application.aggregate([
    {
      $match: {
        job: { $in: result.items.map((job) => job._id) },
        status: { $ne: "withdrawn" },
      },
    },
    { $group: { _id: "$job", count: { $sum: 1 } } },
  ]);
  const countFor = new Map(counts.map(({ _id, count }) => [String(_id), count]));
  res.json({
    ...result,
    items: result.items.map((job) => ({
      ...job,
      applications: countFor.get(String(job._id)) ?? 0,
    })),
  });
});

companyRoutes.post("/jobs", async (req, res) => {
  const job = await Job.create({ ...jobSchema.parse(req.body), company: req.company.id });
  res.status(201).json({ job });
});

companyRoutes.get("/jobs/:id", async (req, res) => {
  res.json({ job: await findJob(req) });
});

// An edited job is checked again, so that nothing unseen goes live
companyRoutes.put("/jobs/:id", async (req, res) => {
  const job = await findJob(req);
  job.set({ ...jobSchema.parse(req.body), status: "pending" });
  await job.save();
  res.json({ job });
});

companyRoutes.patch("/jobs/:id/open", async (req, res) => {
  const { isOpen } = openSchema.parse(req.body);
  const job = await findJob(req);
  // Only a published job can be closed, so reopening never skips the admin
  if (job.status !== (isOpen ? "closed" : "published")) {
    throw new HttpError(409, `Only a ${isOpen ? "closed" : "published"} job can be ${isOpen ? "reopened" : "closed"}.`);
  }
  job.status = isOpen ? "published" : "closed";
  await job.save();
  res.json({ job });
});

companyRoutes.get("/jobs/:id/applications", async (req, res) => {
  const { page } = listSchema.parse(req.query);
  const job = await findJob(req);
  const result = await paginate(
    Application,
    { job: job.id, status: { $ne: "withdrawn" } },
    page,
    (query) =>
      query
        .sort({ createdAt: -1 })
        .populate("seeker", "name email phone location headline skills")
        .populate("resume", "filename")
  );
  res.json({ ...result, job: { _id: job._id, title: job.title, status: job.status } });
});

companyRoutes.patch("/applications/:id", async (req, res) => {
  const { status } = reviewSchema.parse(req.body);
  const application = await Application.findOneAndUpdate(
    { _id: req.params.id, company: req.company.id, status: { $ne: "withdrawn" } },
    { status },
    { returnDocument: "after" }
  );
  if (!application) throw new HttpError(404, "Application not found.");
  res.json({ application });
});
