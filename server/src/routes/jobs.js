import { Router } from "express";
import { contains, paginate } from "../lists.js";
import { requireRole } from "../middleware/auth.js";
import { HttpError } from "../middleware/errors.js";
import { Application } from "../models/Application.js";
import { Company } from "../models/Company.js";
import { Job } from "../models/Job.js";
import { applySchema, jobSearchSchema } from "../schemas.js";
import { PUBLIC_COMPANY, publicJobs } from "../visibility.js";

export const jobRoutes = Router();

const SORTS = {
  recent: { publishedAt: -1, _id: -1 },
  trending: { views: -1, _id: -1 },
  salary: { salary: -1, _id: -1 },
};

jobRoutes.get("/", async (req, res) => {
  const { q, location, type, minSalary, sort, page } = jobSearchSchema.parse(req.query);
  const visible = await publicJobs();
  const filter = { $and: [visible] };
  if (q) {
    const companies = await Company.find({ name: contains(q) }).distinct("_id");
    filter.$and.push({
      $or: [
        { title: contains(q) },
        { tags: contains(q) },
        { company: { $in: companies } },
      ],
    });
  }
  if (location) filter.$and.push({ location: contains(location) });
  if (type) filter.$and.push({ type });
  if (minSalary) filter.$and.push({ salary: { $gte: minSalary } });

  res.json(
    await paginate(Job, filter, page, (query) =>
      query
        .select("title location type salary tags publishedAt company")
        .sort(SORTS[sort])
        .populate("company", "name")
    )
  );
});

jobRoutes.get("/:id", async (req, res) => {
  const visible = await publicJobs();
  const job = await Job.findOneAndUpdate(
    { $and: [{ _id: req.params.id }, visible] },
    { $inc: { views: 1 } },
    { timestamps: false, returnDocument: "after" }
  )
    .select("-views")
    .populate("company", PUBLIC_COMPANY);
  if (!job) throw new HttpError(404, "This job is no longer available.");

  // Jobs that share a tag come first, then the newest
  const card = "title location type salary company";
  const others = { $and: [visible, { _id: { $ne: job._id } }] };
  const similar = await Job.find({ $and: [others, { tags: { $in: job.tags } }] })
    .select(card)
    .sort(SORTS.recent)
    .limit(3)
    .populate("company", "name");
  const more = await Job.find({
    $and: [others, { _id: { $nin: similar.map((item) => item._id) } }],
  })
    .select(card)
    .sort(SORTS.recent)
    .limit(3)
    .populate("company", "name");

  res.json({ job, related: [...similar, ...more].slice(0, 3) });
});

jobRoutes.post("/:id/apply", requireRole("seeker"), async (req, res) => {
  const { coverLetter } = applySchema.parse(req.body ?? {});
  const job = await Job.findOne({
    $and: [{ _id: req.params.id }, await publicJobs()],
  });
  if (!job) throw new HttpError(404, "This job is no longer available.");
  if (!req.user.resume) {
    throw new HttpError(400, "Add your resume to your profile before applying.");
  }

  try {
    const application = await Application.create({
      job: job.id,
      company: job.company,
      seeker: req.user.id,
      resume: req.user.resume,
      coverLetter,
    });
    res.status(201).json({ application });
  } catch (error) {
    if (error.code === 11000) {
      throw new HttpError(409, "You have already applied for this job.");
    }
    throw error;
  }
});
