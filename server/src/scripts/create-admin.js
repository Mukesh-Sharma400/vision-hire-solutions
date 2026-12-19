// Creates the admin account from the ADMIN_ settings in .env. Admins can't sign up
// on the website.

import mongoose from "mongoose";
import { config, requireConfig } from "../config.js";
import { User } from "../models/User.js";
import { registerSchema } from "../schemas.js";

requireConfig("MONGODB_URI", "ADMIN_NAME", "ADMIN_EMAIL", "ADMIN_PASSWORD");

// Checked by the same rules as everyone else's account
const checked = registerSchema.safeParse({
  role: "seeker",
  name: process.env.ADMIN_NAME,
  email: process.env.ADMIN_EMAIL,
  password: process.env.ADMIN_PASSWORD,
});
if (!checked.success) {
  console.error(checked.error.issues.map((issue) => issue.message).join("\n"));
  process.exit(1);
}

await mongoose.connect(config.mongoUri);
const { name, email, password } = checked.data;
if (await User.exists({ email })) {
  console.error("An account with this email already exists. Nothing was changed.");
  process.exitCode = 1;
} else {
  const admin = new User({ name, email, role: "admin" });
  await admin.setPassword(password);
  await admin.save();
  console.log("Admin account created. You can now remove ADMIN_PASSWORD from .env.");
}
await mongoose.disconnect();
