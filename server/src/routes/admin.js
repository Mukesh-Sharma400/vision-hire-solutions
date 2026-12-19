import { Router } from "express";
import { contains, paginate } from "../lists.js";
import { HttpError } from "../middleware/errors.js";
import { Application, APPLICATION_STATUSES } from "../models/Application.js";
import { Company, COMPANY_STATUSES } from "../models/Company.js";
import { Job, JOB_STATUSES } from "../models/Job.js";
import { Message } from "../models/Message.js";
import { ROLES, User } from "../models/User.js";
import {
  blockSchema,
  companyStatusSchema,
  handledSchema,
  jobStatusSchema,
  listSchema,
} from "../schemas.js";

export const adminRoutes = Router();

// Adds a filter only when its value is one that exists
const statusFilter = (status, allowed, field = "status") =>
  allowed.includes(status) ? { [field]: status } : {};

const update = async (model, id, changes) => {
  const item = await model.findByIdAndUpdate(id, changes, { returnDocument: "after" });
  if (!item) throw new HttpError(404, "Not found");
  return item;
};

adminRoutes.get("/stats", async (req, res) => {
  const [
    seekers,
    companies,
    publishedJobs,
    applications,
    pendingCompanies,
    pendingJobs,
    newMessages,
  ] = await Promise.all([
    User.countDocuments({ role: "seeker" }),
    Company.countDocuments(),
    Job.countDocuments({ status: "published" }),
    Application.countDocuments(),
    Company.countDocuments({ status: "pending" }),
    Job.countDocuments({ status: "pending" }),
    Message.countDocuments({ isHandled: false }),
  ]);
  res.json({
    seekers,
    companies,
    publishedJobs,
    applications,
    pendingCompanies,
    pendingJobs,
    newMessages,
  });
});

adminRoutes.get("/companies", async (req, res) => {
  const { q, status, page } = listSchema.parse(req.query);
  const filter = {
    ...(q && { name: contains(q) }),
    ...statusFilter(status, COMPANY_STATUSES),
  };
  res.json(
    await paginate(Company, filter, page, (query) =>
      query.sort({ createdAt: -1 }).populate("owner", "name email isBlocked")
    )
  );
});

adminRoutes.patch("/companies/:id", async (req, res) => {
  const { status } = companyStatusSchema.parse(req.body);
  res.json({ company: await update(Company, req.params.id, { status }) });
});

adminRoutes.get("/jobs", async (req, res) => {
  const { q, status, page } = listSchema.parse(req.query);
  const filter = {
    ...(q && { title: contains(q) }),
    ...statusFilter(status, JOB_STATUSES),
  };
  res.json(
    await paginate(Job, filter, page, (query) =>
      query.sort({ createdAt: -1 }).populate("company", "name status")
    )
  );
});

adminRoutes.patch("/jobs/:id", async (req, res) => {
  const { status } = jobStatusSchema.parse(req.body);
  const job = await Job.findById(req.params.id);
  if (!job) throw new HttpError(404, "Not found");
  if (job.status === "closed") {
    throw new HttpError(409, "The company closed this job.");
  }
  job.status = status;
  if (status === "published") job.publishedAt ??= new Date();
  await job.save();
  res.json({ job });
});

adminRoutes.get("/users", async (req, res) => {
  const { q, status, page } = listSchema.parse(req.query);
  const filter = {
    ...(q && { $or: [{ name: contains(q) }, { email: contains(q) }] }),
    ...statusFilter(status, ROLES, "role"),
  };
  res.json(
    await paginate(User, filter, page, (query) =>
      query.select("name email role isBlocked createdAt").sort({ createdAt: -1 })
    )
  );
});

adminRoutes.patch("/users/:id", async (req, res) => {
  const { isBlocked } = blockSchema.parse(req.body);
  const user = await User.findById(req.params.id);
  if (!user) throw new HttpError(404, "Not found");
  if (user.role === "admin") {
    throw new HttpError(403, "Admin accounts can't be blocked here.");
  }
  user.isBlocked = isBlocked;
  await user.save();
  res.json({ user: { _id: user._id, isBlocked } });
});

adminRoutes.get("/applications", async (req, res) => {
  const { status, page } = listSchema.parse(req.query);
  res.json(
    await paginate(
      Application,
      statusFilter(status, APPLICATION_STATUSES),
      page,
      (query) =>
        query
          .sort({ createdAt: -1 })
          .populate("job", "title")
          .populate("company", "name")
          .populate("seeker", "name email")
          .populate("resume", "filename")
    )
  );
});

adminRoutes.get("/messages", async (req, res) => {
  const { status, page } = listSchema.parse(req.query);
  const filter = {
    ...(status === "new" && { isHandled: false }),
    ...(status === "handled" && { isHandled: true }),
  };
  res.json(
    await paginate(Message, filter, page, (query) => query.sort({ createdAt: -1 }))
  );
});

adminRoutes.patch("/messages/:id", async (req, res) => {
  const { isHandled } = handledSchema.parse(req.body);
  res.json({ message: await update(Message, req.params.id, { isHandled }) });
});
