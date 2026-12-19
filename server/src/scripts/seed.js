// Fills an empty database with the sample accounts and jobs in demo-data.js.

import { pathToFileURL } from "node:url";
import mongoose from "mongoose";
import { config, requireConfig } from "../config.js";
import { Company } from "../models/Company.js";
import { Job } from "../models/Job.js";
import { User } from "../models/User.js";
import { DEMO_PASSWORD, demoCompany, demoJobs, demoUsers } from "./demo-data.js";

const DAY = 24 * 60 * 60 * 1000;

export const seed = async () => {
  if (config.isProduction) {
    throw new Error("Sample accounts have public passwords, so they can't be used in production.");
  }
  if (await User.exists({})) throw new Error("The database already has accounts.");

  const users = {};
  for (const [key, details] of Object.entries(demoUsers)) {
    users[key] = new User(details);
    await users[key].setPassword(DEMO_PASSWORD);
    await users[key].save();
  }
  const company = await Company.create({ ...demoCompany, owner: users.company.id });
  await Job.create(
    demoJobs.map((job, index) => ({
      ...job,
      company: company.id,
      status: "published",
      publishedAt: new Date(Date.now() - index * DAY),
    }))
  );
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  requireConfig("MONGODB_URI");
  await mongoose.connect(config.mongoUri);
  try {
    await seed();
    console.log("Sample data added. The accounts are in src/scripts/demo-data.js.");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
  await mongoose.disconnect();
}
