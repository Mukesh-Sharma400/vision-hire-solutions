import mongoose from "mongoose";
import { MulterError } from "multer";
import { ZodError } from "zod";

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Every error leaves as { message, fields? }. `fields` maps a form field to what
// is wrong with it.
export const handleError = (error, req, res, next) => {
  if (error instanceof ZodError) {
    const fields = {};
    for (const issue of error.issues) {
      fields[issue.path[0] ?? "form"] ??= issue.message;
    }
    return res
      .status(400)
      .json({ message: "Please check the highlighted fields.", fields });
  }
  if (error instanceof HttpError) {
    return res.status(error.status).json({ message: error.message });
  }
  if (error instanceof MulterError) {
    const message =
      error.code === "LIMIT_FILE_SIZE"
        ? "The file must be 2 MB or smaller."
        : "The file could not be uploaded.";
    return res.status(400).json({ message });
  }
  // An address with a malformed id is an address that doesn't exist
  if (error instanceof mongoose.Error.CastError) {
    return res.status(404).json({ message: "Not found" });
  }
  // Express reports bad JSON and the like with a 4xx status
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ message: "Invalid request" });
  }
  console.error(error);
  res.status(500).json({ message: "Something went wrong. Please try again." });
};
