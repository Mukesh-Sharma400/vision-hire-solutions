import mongoose from "mongoose";

// A company's jobs are public only while it is approved
export const COMPANY_STATUSES = ["pending", "approved", "rejected"];

const companySchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    name: { type: String, required: true },
    website: { type: String, default: "" },
    industry: { type: String, default: "" },
    location: { type: String, default: "" },
    about: { type: String, default: "" },
    status: { type: String, enum: COMPANY_STATUSES, default: "pending" },
  },
  { timestamps: true }
);

export const Company = mongoose.model("Company", companySchema);
