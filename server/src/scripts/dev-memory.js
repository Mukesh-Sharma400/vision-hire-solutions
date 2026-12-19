// Runs the API with sample data in a temporary database, so MongoDB doesn't have to
// be installed. Everything is lost when it stops.

import { randomBytes } from "node:crypto";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import { createApp } from "../app.js";
import { config } from "../config.js";
import { seed } from "./seed.js";

process.env.JWT_SECRET ??= randomBytes(32).toString("hex");

const database = await MongoMemoryServer.create();
await mongoose.connect(database.getUri());
await mongoose.syncIndexes();
await seed();

createApp().listen(config.port, () =>
  console.log(
    `API running on http://localhost:${config.port} with sample data. The accounts are in src/scripts/demo-data.js.`
  )
);
