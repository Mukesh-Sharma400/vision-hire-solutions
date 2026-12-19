import bcrypt from "bcryptjs";
import mongoose from "mongoose";

export const ROLES = ["seeker", "company", "admin"];

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, required: true },
    isBlocked: { type: Boolean, default: false },
    // Raised to end every session, e.g. after a password change
    sessionVersion: { type: Number, default: 0 },

    // Job seekers only
    phone: { type: String, default: "" },
    location: { type: String, default: "" },
    headline: { type: String, default: "" },
    skills: [String],
    resume: { type: mongoose.ObjectId, ref: "Resume" },
    savedJobs: [{ type: mongoose.ObjectId, ref: "Job" }],
  },
  { timestamps: true }
);

userSchema.methods.setPassword = async function (password) {
  this.passwordHash = await bcrypt.hash(password, 12);
};

userSchema.methods.hasPassword = function (password) {
  return bcrypt.compare(password, this.passwordHash);
};

export const User = mongoose.model("User", userSchema);
