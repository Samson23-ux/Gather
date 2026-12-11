import "dotenv/config";
import express from "express";
import { db, redis } from "./prisma/db.js";

const app = express();

app.use(express.json);
app.use(express.urlencoded({ extended: true }));

const main = async () => {
  await db.connect();
  await redis.connect();

  const port = process.env.PORT;
  const server = app.listen(port, () =>
    console.log(`Listening on port ${port}`),
  );

  let shuttingDown = false;

  const shutdown = async (signal) => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(`${signal} signal received, shutting down...`);

    server.close(async (err) => {
      try {
        await db.close();
        await redis.close();
      } finally {
        process.exit(err ? 1 : 0);
      }
    });

    setTimeout(() => process.exit(1), 10000).unref();
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
};

main().catch((error) => {
  console.log(`Startup failed: ${error}`);
  process.exit(1);
});
