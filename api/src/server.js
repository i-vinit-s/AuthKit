const app = require("./app");
const env = require("./config/env");
const createIndexes = require("./config/indexes");
const { connectDB, closeDB } = require("./config/db");
const { initializeRateLimiters } = require("./services/rate-limit.service");

async function startServer() {
  try {
    await connectDB();
    await createIndexes();
    await initializeRateLimiters();

    const server = app.listen(env.PORT, () => {
      console.log(`AuthKit API running on port ${env.PORT}`);
    });

    process.on("SIGINT", async () => {
      console.log("\nShutting down...");

      await closeDB();

      server.close(() => {
        process.exit(0);
      });
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

startServer();
