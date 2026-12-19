import mongoose from "mongoose";

// Kept in the database rather than on disk, because most hosts wipe their disk on
// every deployment. Files are limited to 2 MB.
const resumeSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.ObjectId, ref: "User", required: true },
    filename: { type: String, required: true },
    data: { type: Buffer, required: true, select: false },
  },
  { timestamps: true }
);

export const Resume = mongoose.model("Resume", resumeSchema);
