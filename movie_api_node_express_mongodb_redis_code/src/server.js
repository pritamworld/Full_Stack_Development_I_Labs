import app from "./app.js";
import { env } from "./config/env.js";
import { connectMongo, disconnectMongo } from "./db/mongo.js";
import { connectRedis, closeRedis } from "./db/redis.js";

await connectMongo();

try {
  await connectRedis();
} catch (e) {
  console.warn("Redis unavailable; continuing without cache");
}

const server = app.listen(env.port, () =>
  console.log(`API: http://localhost:${env.port}`),
);

async function shutdown(signal) {
  console.log(signal);
  server.close(async () => {
    await closeRedis();
    await disconnectMongo();
    process.exit(0);
  });
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
