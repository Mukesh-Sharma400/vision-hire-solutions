import bcrypt from "bcryptjs";
import { Router } from "express";
import { endSession, requireRole, startSession } from "../middleware/auth.js";
import { HttpError } from "../middleware/errors.js";
import { loginLimit, registerLimit } from "../middleware/limits.js";
import { Company } from "../models/Company.js";
import { ROLES, User } from "../models/User.js";
import { changePasswordSchema, loginSchema, registerSchema } from "../schemas.js";

export const authRoutes = Router();

const account = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  savedJobs: user.savedJobs,
});

// Compared with when an email is unknown, so that both cases take as long and
// nobody can tell who has an account
const unknownUserHash = bcrypt.hashSync("no such user", 12);

authRoutes.post("/register", registerLimit, async (req, res) => {
  const { companyName, password, ...details } = registerSchema.parse(req.body);
  const user = new User(details);
  await user.setPassword(password);

  try {
    await user.save();
  } catch (error) {
    if (error.code === 11000) {
      throw new HttpError(409, "An account with this email already exists.");
    }
    throw error;
  }

  if (user.role === "company") {
    try {
      await Company.create({ owner: user.id, name: companyName });
    } catch (error) {
      // Don't leave an account without its company
      await user.deleteOne();
      throw error;
    }
  }

  startSession(res, user);
  res.status(201).json({ user: account(user) });
});

authRoutes.post("/login", loginLimit, async (req, res) => {
  const { email, password } = loginSchema.parse(req.body);
  const user = await User.findOne({ email }).select("+passwordHash");
  const isCorrect = await bcrypt.compare(
    password,
    user?.passwordHash ?? unknownUserHash
  );
  if (!user || !isCorrect) {
    throw new HttpError(401, "Wrong email or password.");
  }
  if (user.isBlocked) {
    throw new HttpError(403, "This account is blocked. Please contact us.");
  }
  startSession(res, user);
  res.json({ user: account(user) });
});

authRoutes.post("/logout", (req, res) => {
  endSession(res);
  res.status(204).end();
});

authRoutes.get("/me", (req, res) => {
  res.json({ user: req.user ? account(req.user) : null });
});

authRoutes.post(
  "/password",
  requireRole(...ROLES),
  loginLimit,
  async (req, res) => {
    const { currentPassword, newPassword } = changePasswordSchema.parse(req.body);
    const user = await User.findById(req.user.id).select("+passwordHash");
    if (!(await user.hasPassword(currentPassword))) {
      throw new HttpError(400, "Your current password is wrong.");
    }
    await user.setPassword(newPassword);
    user.sessionVersion += 1; // logs out every other device
    await user.save();
    startSession(res, user);
    res.status(204).end();
  }
);
