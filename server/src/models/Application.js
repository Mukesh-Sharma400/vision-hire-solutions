import mongoose from "mongoose";

// What a company can set. "applied" is the start, and only the job seeker can
// set "withdrawn".
export const REVIEW_STATUSES = ["shortlisted", "interview", "hired", "rejected"];
export const APPLICATION_STATUSES = [
  "applied",
  ...REVIEW_STATUSES,
  "withdrawn",
];

const applicationSchema = new mongoose.Schema(
  {
    job: { type: mongoose.ObjectId, ref: "Job", required: true },
    company: { type: mongoose.ObjectId, ref: "Company", required: true },
    seeker: { type: mongoose.ObjectId, ref: "User", required: true },
    // The resume as it was when applying, even if replaced later
    resume: { type: mongoose.ObjectId, ref: "Resume", required: true },
    coverLetter: { type: String, default: "" },
    status: { type: String, enum: APPLICATION_STATUSES, default: "applied" },
  },
  { timestamps: true }
);

applicationSchema.index({ job: 1, seeker: 1 }, { unique: true });
applicationSchema.index({ seeker: 1, createdAt: -1 });
applicationSchema.index({ resume: 1 });

export const Application = mongoose.model("Application", applicationSchema);
