import { createClient } from "redis";
import { env } from "../config/env.js";

export const redis = createClient({ url: env.redisUrl });

redis.on("error", (e) => console.error("Redis error", e));

export async function connectRedis() {
  await redis.connect();
  console.log("Redis connected");
}

export async function closeRedis() {
  if (redis.isOpen) await redis.quit();
}
