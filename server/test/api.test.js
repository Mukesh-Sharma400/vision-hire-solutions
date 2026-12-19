import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import request from "supertest";

process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "test-secret";

const { createApp } = await import("../src/app.js");
const { User } = await import("../src/models/User.js");

const PASSWORD = "a-good-password";
const PDF = Buffer.from("%PDF-1.4 test");
const JOB = {
  title: "Frontend Developer",
  location: "Kolkata, India",
  type: "Full-time",
  salary: 900000,
  tags: ["React.js"],
  overview: "Build pages.",
};

let database;
let app;

before(async () => {
  database = await MongoMemoryServer.create();
  await mongoose.connect(database.getUri());
  app = createApp();
});
after(async () => {
  await mongoose.disconnect();
  await database.stop();
});
beforeEach(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.syncIndexes();
});

const register = async (role, email, extra = {}) => {
  const agent = request.agent(app);
  await agent
    .post("/api/auth/register")
    .send({ role, name: "Test", email, password: PASSWORD, companyName: "Acme", ...extra })
    .expect(201);
  return agent;
};

const loginAdmin = async () => {
  const admin = new User({ name: "Admin", email: "admin@x.test", role: "admin" });
  await admin.setPassword(PASSWORD);
  await admin.save();
  const agent = request.agent(app);
  await agent.post("/api/auth/login").send({ email: "admin@x.test", password: PASSWORD }).expect(200);
  return agent;
};

// An approved company with one published job
const publishJob = async (admin, email = "company@x.test") => {
  const company = await register("company", email);
  const { _id: companyId } = (await company.get("/api/company")).body.company;
  await admin.patch(`/api/admin/companies/${companyId}`).send({ status: "approved" }).expect(200);
  const { _id: jobId } = (await company.post("/api/company/jobs").send(JOB).expect(201)).body.job;
  await admin.patch(`/api/admin/jobs/${jobId}`).send({ status: "published" }).expect(200);
  return { company, companyId, jobId };
};

const addResume = (seeker) =>
  seeker.put("/api/seeker/resume").attach("resume", PDF, "cv.pdf").expect(200);

const publicTotal = async () => (await request(app).get("/api/jobs")).body.total;

test("nobody can sign up as an admin or give themselves a status", async () => {
  await request(app)
    .post("/api/auth/register")
    .send({ role: "admin", name: "X", email: "x@x.test", password: PASSWORD })
    .expect(400);
  const company = await register("company", "c@x.test", { status: "approved" });
  await company.put("/api/company").send({ name: "Acme", status: "approved" }).expect(200);
  assert.equal((await company.get("/api/company")).body.company.status, "pending");
  const { job } = (await company.post("/api/company/jobs").send({ ...JOB, status: "published" })).body;
  assert.equal(job.status, "pending");
});

test("accounts: duplicates, wrong passwords and hidden hashes", async () => {
  await register("seeker", "s@x.test");
  const again = await request(app)
    .post("/api/auth/register")
    .send({ role: "seeker", name: "X", email: "S@x.test", password: PASSWORD });
  assert.equal(again.status, 409);
  await request(app).post("/api/auth/login").send({ email: "s@x.test", password: "wrong" }).expect(401);
  await request(app).post("/api/auth/login").send({ email: { $ne: "" }, password: PASSWORD }).expect(400);
  const login = await request(app).post("/api/auth/login").send({ email: "s@x.test", password: PASSWORD }).expect(200);
  assert.equal(login.body.user.passwordHash, undefined);
  assert.match(login.headers["set-cookie"][0], /HttpOnly.*SameSite=Lax/);
});

test("each role reaches only its own area", async () => {
  const areas = { seeker: "/api/seeker/profile", company: "/api/company", admin: "/api/admin/stats" };
  const agents = {
    seeker: await register("seeker", "s@x.test"),
    company: await register("company", "c@x.test"),
    admin: await loginAdmin(),
  };
  for (const [role, agent] of Object.entries(agents)) {
    for (const [area, path] of Object.entries(areas)) {
      await agent.get(path).expect(role === area ? 200 : 403);
    }
  }
  await request(app).get(areas.admin).expect(401);
});

test("a job is public only when it and its company are approved", async () => {
  const admin = await loginAdmin();
  const { company, companyId, jobId } = await publishJob(admin);
  assert.equal(await publicTotal(), 1);

  await admin.patch(`/api/admin/companies/${companyId}`).send({ status: "rejected" }).expect(200);
  assert.equal(await publicTotal(), 0);
  await request(app).get(`/api/jobs/${jobId}`).expect(404);
  await admin.patch(`/api/admin/companies/${companyId}`).send({ status: "approved" }).expect(200);

  // Closing and reopening needs no approval, but editing does
  await company.patch(`/api/company/jobs/${jobId}/open`).send({ isOpen: false }).expect(200);
  assert.equal(await publicTotal(), 0);
  await company.patch(`/api/company/jobs/${jobId}/open`).send({ isOpen: true }).expect(200);
  assert.equal(await publicTotal(), 1);
  await company.put(`/api/company/jobs/${jobId}`).send({ ...JOB, title: "New" }).expect(200);
  assert.equal(await publicTotal(), 0);
  await company.patch(`/api/company/jobs/${jobId}/open`).send({ isOpen: true }).expect(409);
});

test("applying, reviewing and withdrawing", async () => {
  const admin = await loginAdmin();
  const { company, jobId } = await publishJob(admin);
  const seeker = await register("seeker", "s@x.test");

  await seeker.post(`/api/jobs/${jobId}/apply`).send({}).expect(400); // no resume yet
  await seeker.put("/api/seeker/resume").attach("resume", Buffer.from("<html>"), "cv.pdf").expect(400);
  await addResume(seeker);
  await company.post(`/api/jobs/${jobId}/apply`).send({}).expect(403);
  await seeker.post(`/api/jobs/${jobId}/apply`).send({ coverLetter: "Hi" }).expect(201);
  await seeker.post(`/api/jobs/${jobId}/apply`).send({}).expect(409);

  const { items } = (await company.get(`/api/company/jobs/${jobId}/applications`).expect(200)).body;
  assert.equal(items.length, 1);
  assert.equal(items[0].seeker.passwordHash, undefined);

  const review = `/api/company/applications/${items[0]._id}`;
  await company.patch(review).send({ status: "withdrawn" }).expect(400);
  await company.patch(review).send({ status: "interview" }).expect(200);
  const mine = (await seeker.get("/api/seeker/applications")).body.items[0];
  assert.equal(mine.status, "interview");
  await seeker.post(`/api/seeker/applications/${mine._id}/withdraw`).expect(200);
  await company.patch(review).send({ status: "hired" }).expect(404);
});

test("one company can't see or change another's jobs, applicants or resumes", async () => {
  const admin = await loginAdmin();
  const { company, jobId } = await publishJob(admin);
  const { company: rival } = await publishJob(admin, "rival@x.test");
  const seeker = await register("seeker", "s@x.test");
  await addResume(seeker);
  await seeker.post(`/api/jobs/${jobId}/apply`).send({}).expect(201);
  const [application] = (await company.get(`/api/company/jobs/${jobId}/applications`)).body.items;
  const resume = `/api/resumes/${application.resume._id}`;

  await rival.get(`/api/company/jobs/${jobId}`).expect(404);
  await rival.put(`/api/company/jobs/${jobId}`).send(JOB).expect(404);
  await rival.get(`/api/company/jobs/${jobId}/applications`).expect(404);
  await rival.patch(`/api/company/applications/${application._id}`).send({ status: "hired" }).expect(404);
  await rival.get(resume).expect(404);
  await (await register("seeker", "other@x.test")).get(resume).expect(404);
  await request(app).get(resume).expect(401);
  for (const allowed of [company, seeker, admin]) await allowed.get(resume).expect(200);

  // Replacing the resume leaves the one already sent in place
  await addResume(seeker);
  await company.get(resume).expect(200);
});

test("blocking takes effect at once and hides a company's jobs", async () => {
  const admin = await loginAdmin();
  const { company } = await publishJob(admin);
  const { items } = (await admin.get("/api/admin/users?status=company")).body;
  await admin.patch(`/api/admin/users/${items[0]._id}`).send({ isBlocked: true }).expect(200);
  await company.get("/api/company").expect(401);
  await request(app).post("/api/auth/login").send({ email: "company@x.test", password: PASSWORD }).expect(403);
  assert.equal(await publicTotal(), 0);

  const { items: admins } = (await admin.get("/api/admin/users?status=admin")).body;
  await admin.patch(`/api/admin/users/${admins[0]._id}`).send({ isBlocked: true }).expect(403);
});

test("changing a password logs out other devices", async () => {
  const phone = await register("seeker", "s@x.test");
  const laptop = request.agent(app);
  await laptop.post("/api/auth/login").send({ email: "s@x.test", password: PASSWORD }).expect(200);
  await laptop.post("/api/auth/password").send({ currentPassword: "nope", newPassword: "another-password" }).expect(400);
  await laptop.post("/api/auth/password").send({ currentPassword: PASSWORD, newPassword: "another-password" }).expect(204);
  await laptop.get("/api/seeker/profile").expect(200);
  await phone.get("/api/seeker/profile").expect(401);
});

test("search, saved jobs, contact messages and bad addresses", async () => {
  const admin = await loginAdmin();
  const { jobId } = await publishJob(admin);
  const find = async (query) => (await request(app).get(`/api/jobs?${query}`).expect(200)).body.total;
  assert.equal(await find("q=front"), 1);
  assert.equal(await find("q=react.js"), 1);
  assert.equal(await find("q=acme"), 1);
  assert.equal(await find("q=.*"), 0);
  assert.equal(await find("q[$ne]=x"), 1);
  assert.equal(await find("type=Contract"), 0);
  assert.equal(await find("minSalary=1000000"), 0);
  assert.equal(await find("page=banana"), 1);
  await request(app).get("/api/jobs/not-an-id").expect(404);

  const seeker = await register("seeker", "s@x.test");
  await seeker.put(`/api/seeker/saved/${jobId}`).expect(204);
  await seeker.put(`/api/seeker/saved/${jobId}`).expect(204);
  assert.equal((await seeker.get("/api/seeker/saved")).body.items.length, 1);
  await seeker.delete(`/api/seeker/saved/${jobId}`).expect(204);
  assert.equal((await seeker.get("/api/seeker/saved")).body.items.length, 0);

  const invalid = await request(app).post("/api/contact").send({ name: "A", email: "bad" }).expect(400);
  assert.deepEqual(Object.keys(invalid.body.fields).sort(), ["email", "message"]);
  await request(app).post("/api/contact").send({ name: "A", email: "a@x.test", message: "Hello" }).expect(201);
  const [message] = (await admin.get("/api/admin/messages?status=new")).body.items;
  await admin.patch(`/api/admin/messages/${message._id}`).send({ isHandled: true }).expect(200);
  assert.equal((await admin.get("/api/admin/stats")).body.newMessages, 0);
});
