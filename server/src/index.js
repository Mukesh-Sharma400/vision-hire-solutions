import mongoose from "mongoose";
import { createApp } from "./app.js";
import { config, requireConfig } from "./config.js";

requireConfig("MONGODB_URI", "JWT_SECRET");
if (config.isProduction && config.jwtSecret.length < 32) {
  console.error("JWT_SECRET must be at least 32 characters.");
  process.exit(1);
}

await mongoose.connect(config.mongoUri);
const server = createApp().listen(config.port, () =>
  console.log(`API running on http://localhost:${config.port}`)
);

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () =>
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    })
  );
}
