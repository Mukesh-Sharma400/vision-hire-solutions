// What each form may send. Fields not listed here are dropped, so nobody can set
// their own role or approve their own job.

import { z } from "zod";
import { COMPANY_STATUSES } from "./models/Company.js";
import { REVIEW_STATUSES } from "./models/Application.js";
import { JOB_TYPES } from "./models/Job.js";

const text = (max, label) =>
  z
    .string(`${label} is required.`)
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);

const optionalText = (max, label) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be ${max} characters or fewer.`)
    .default("");

const list = (max, length, label) =>
  z
    .array(z.string().trim().min(1).max(length, `Each item in ${label} must be ${length} characters or fewer.`))
    .max(max, `Add up to ${max} items to ${label}.`)
    .default([]);

const email = z
  .string("Email is required.")
  .trim()
  .toLowerCase()
  .max(254)
  .pipe(z.email("Enter a valid email address."));

// bcrypt ignores everything past 72 bytes
const password = z
  .string("Password is required.")
  .min(8, "Use at least 8 characters.")
  .refine(
    (value) => Buffer.byteLength(value) <= 72,
    "Use 72 characters or fewer."
  );

const website = z
  .string()
  .trim()
  .max(200)
  .refine(
    (value) => value === "" || /^https?:\/\/[^\s]+\.[^\s]+$/i.test(value),
    "Start the address with https://"
  )
  .default("");

export const registerSchema = z.discriminatedUnion(
  "role",
  [
    z.object({
      role: z.literal("seeker"),
      name: text(80, "Name"),
      email,
      password,
    }),
    z.object({
      role: z.literal("company"),
      name: text(80, "Name"),
      companyName: text(120, "Company name"),
      email,
      password,
    }),
  ],
  "Choose what kind of account you want."
);

export const loginSchema = z.object({
  email,
  password: z.string("Password is required.").min(1, "Password is required.").max(200),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string("Enter your current password.").min(1, "Enter your current password.").max(200),
  newPassword: password,
});

export const profileSchema = z.object({
  name: text(80, "Name"),
  phone: optionalText(20, "Phone number"),
  location: optionalText(100, "Location"),
  headline: optionalText(120, "Headline"),
  skills: list(20, 40, "skills"),
});

export const companySchema = z.object({
  name: text(120, "Company name"),
  website,
  industry: optionalText(80, "Industry"),
  location: optionalText(100, "Location"),
  about: optionalText(2000, "About"),
});

export const jobSchema = z.object({
  title: text(120, "Title"),
  location: text(100, "Location"),
  type: z.enum(JOB_TYPES, "Choose a job type."),
  salary: z.coerce
    .number("Enter the yearly salary in rupees.")
    .int("Enter a whole number.")
    .min(1, "Enter the yearly salary in rupees.")
    .max(1_000_000_000, "That salary is too high."),
  tags: list(8, 40, "tags"),
  overview: text(5000, "Overview"),
  responsibilities: list(20, 300, "responsibilities"),
  qualifications: list(20, 300, "qualifications"),
});

export const applySchema = z.object({
  coverLetter: optionalText(3000, "Cover letter"),
});

export const contactSchema = z.object({
  name: text(80, "Name"),
  email,
  phone: optionalText(20, "Phone number"),
  message: text(3000, "Message"),
});

export const reviewSchema = z.object({ status: z.enum(REVIEW_STATUSES) });
export const openSchema = z.object({ isOpen: z.boolean() });
export const companyStatusSchema = z.object({ status: z.enum(COMPANY_STATUSES) });
export const jobStatusSchema = z.object({
  status: z.enum(["published", "rejected"]),
});
export const blockSchema = z.object({ isBlocked: z.boolean() });
export const handledSchema = z.object({ isHandled: z.boolean() });

const page = z.coerce.number().int().min(1).max(1000).catch(1);

export const jobSearchSchema = z.object({
  q: z.string().trim().max(100).catch(""),
  location: z.string().trim().max(100).catch(""),
  type: z.enum(JOB_TYPES).optional().catch(undefined),
  minSalary: z.coerce.number().min(0).catch(0),
  sort: z.enum(["recent", "trending", "salary"]).catch("recent"),
  page,
});

export const listSchema = z.object({
  q: z.string().trim().max(100).catch(""),
  status: z.string().max(20).catch(""),
  page,
});
