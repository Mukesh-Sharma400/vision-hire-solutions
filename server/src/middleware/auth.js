import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { User } from "../models/User.js";
import { HttpError } from "./errors.js";

const COOKIE = "session";
const WEEK = 7 * 24 * 60 * 60;

// SameSite=Lax stops other websites from making changes with the visitor's session
const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: config.isProduction,
  path: "/",
};

export const startSession = (res, user) => {
  const token = jwt.sign(
    { sub: user.id, version: user.sessionVersion },
    process.env.JWT_SECRET,
    { algorithm: "HS256", expiresIn: WEEK }
  );
  res.cookie(COOKIE, token, { ...cookieOptions, maxAge: WEEK * 1000 });
};

export const endSession = (res) => res.clearCookie(COOKIE, cookieOptions);

const readToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch {
    return null;
  }
};

// Sets req.user when there is a valid session. The account is read every time, so
// blocking someone or changing a password takes effect at once.
export const loadUser = async (req, res, next) => {
  const session = readToken(req.cookies[COOKIE]);
  if (session) {
    const user = await User.findById(session.sub);
    if (user && !user.isBlocked && user.sessionVersion === session.version) {
      req.user = user;
    }
  }
  next();
};

export const requireRole =
  (...roles) =>
  (req, res, next) => {
    if (!req.user) throw new HttpError(401, "Please log in.");
    if (!roles.includes(req.user.role)) {
      throw new HttpError(403, "You don't have access to this.");
    }
    next();
  };
