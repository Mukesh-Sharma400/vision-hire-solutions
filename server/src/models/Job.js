import mongoose from "mongoose";

export const JOB_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
  "Remote",
];

// pending: waiting for an admin. closed: the company stopped taking applications.
export const JOB_STATUSES = ["pending", "published", "rejected", "closed"];

const jobSchema = new mongoose.Schema(
  {
    company: { type: mongoose.ObjectId, ref: "Company", required: true },
    title: { type: String, required: true },
    location: { type: String, required: true },
    type: { type: String, enum: JOB_TYPES, required: true },
    salary: { type: Number, required: true }, // rupees a year
    tags: [String],
    overview: { type: String, required: true },
    responsibilities: [String],
    qualifications: [String],
    status: { type: String, enum: JOB_STATUSES, default: "pending" },
    publishedAt: Date,
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

jobSchema.index({ status: 1, publishedAt: -1 });
jobSchema.index({ company: 1, createdAt: -1 });

export const Job = mongoose.model("Job", jobSchema);
