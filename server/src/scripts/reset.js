// Deletes every account, company, job, application, resume and message in the
// database, then adds the made-up companies and jobs in sample-data.js. It only
// shows what it would delete unless you add --yes.
//
//   npm run reset            shows what would be deleted
//   npm run reset -- --yes   deletes it and adds the sample data
//
// The sample recruiters get long random passwords that are never shown, so
// nobody can log in as them. If ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD are
// set, the admin account is made again too.
import { randomBytes } from "node:crypto";
import mongoose from "mongoose";
import { config, requireConfig } from "../config.js";
import { Application } from "../models/Application.js";
import { Company } from "../models/Company.js";
import { Job } from "../models/Job.js";
import { Message } from "../models/Message.js";
import { Resume } from "../models/Resume.js";
import { User } from "../models/User.js";
import { registerSchema } from "../schemas.js";
import { sampleCompanies } from "./sample-data.js";

const DAY = 24 * 60 * 60 * 1000;
const models = { User, Company, Job, Application, Resume, Message };

const counts = async () => {
  const entries = await Promise.all(
    Object.entries(models).map(async ([name, model]) => [
      name,
      await model.countDocuments(),
    ])
  );
  return entries.map(([name, count]) => `${count} ${name}`).join(", ");
};

requireConfig("MONGODB_URI");
await mongoose.connect(config.mongoUri);
const { host, name } = mongoose.connection;
console.log(`Database "${name}" on ${host}`);
console.log(`Now: ${await counts()}`);

const jobCount = sampleCompanies.reduce((sum, item) => sum + item.jobs.length, 0);
const hasAdmin = Boolean(
  process.env.ADMIN_NAME && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD
);
if (hasAdmin) {
  // Checked by the same rules as everyone else's account, as in create-admin.js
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
}

if (!process.argv.includes("--yes")) {
  console.log(
    `\nWould delete all of them and add ${sampleCompanies.length} companies with ${jobCount} jobs` +
      (hasAdmin ? ", and the admin account from .env." : ".")
  );
  if (!hasAdmin) {
    console.log("No ADMIN_ settings are set, so there would be no admin account.");
  }
  console.log("Nothing was changed. Add --yes to do it.");
} else {
  for (const model of Object.values(models)) await model.deleteMany({});

  const companies = [];
  for (const { recruiter, company } of sampleCompanies) {
    const owner = new User({ ...recruiter, role: "company" });
    await owner.setPassword(randomBytes(24).toString("hex"));
    await owner.save();
    companies.push(await Company.create({ ...company, owner: owner.id, status: "approved" }));
  }

  // Takes turns between the companies, so the newest jobs aren't all from one
  const longest = Math.max(...sampleCompanies.map((item) => item.jobs.length));
  let index = 0;
  for (let round = 0; round < longest; round++) {
    for (const [i, { jobs }] of sampleCompanies.entries()) {
      if (!jobs[round]) continue;
      await Job.create({
        ...jobs[round],
        company: companies[i].id,
        status: "published",
        // Spread over the last few weeks, newest first
        publishedAt: new Date(Date.now() - index * 2 * DAY),
        views: 40 + ((index * 37) % 160),
      });
      index += 1;
    }
  }

  if (hasAdmin) {
    const admin = new User({
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      role: "admin",
    });
    await admin.setPassword(process.env.ADMIN_PASSWORD);
    await admin.save();
  }
  console.log(`\nDone: ${await counts()}`);
}
await mongoose.disconnect();
