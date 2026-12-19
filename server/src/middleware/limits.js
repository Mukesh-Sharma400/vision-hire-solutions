import { rateLimit } from "express-rate-limit";

const limiter = (minutes, limit, message, options) =>
  rateLimit({
    windowMs: minutes * 60 * 1000,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    skip: () => process.env.NODE_ENV === "test",
    message: { message },
    ...options,
  });

// Only failed logins count, so people who share an address are not locked out
export const loginLimit = limiter(
  15,
  10,
  "Too many attempts. Please try again in 15 minutes.",
  { skipSuccessfulRequests: true }
);
export const registerLimit = limiter(
  60,
  10,
  "Too many new accounts. Please try again in an hour."
);
export const contactLimit = limiter(
  60,
  5,
  "Too many messages. Please try again in an hour."
);
