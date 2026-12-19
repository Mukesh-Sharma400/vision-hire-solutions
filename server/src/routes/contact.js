import { Router } from "express";
import { contactLimit } from "../middleware/limits.js";
import { Message } from "../models/Message.js";
import { contactSchema } from "../schemas.js";

export const contactRoutes = Router();

contactRoutes.post("/", contactLimit, async (req, res) => {
  await Message.create(contactSchema.parse(req.body));
  res.status(201).json({ ok: true });
});
