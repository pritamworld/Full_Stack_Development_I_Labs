import { redis } from "../db/redis.js";
import { env } from "../config/env.js";

// Utility functions for interacting with the Redis cache
// Get, set, and delete JSON values in the Redis cache

// Get a JSON value from the cache by key
export async function getJson(key) {
  if (!redis.isOpen) return null;
  const v = await redis.get(key);
  return v ? JSON.parse(v) : null;
}

// Set a JSON value in the cache by key with an optional TTL
export async function setJson(key, value, ttl = env.cacheTtl) {
  if (redis.isOpen) await redis.set(key, JSON.stringify(value), { EX: ttl });
}

// Delete cache keys matching a pattern
export async function deleteKeys(pattern) {
  if (!redis.isOpen) return;
  let cursor = 0;
  do {
    const r = await redis.scan(cursor, { MATCH: pattern, COUNT: 100 });
    cursor = r.cursor;
    if (r.keys.length) await redis.del(r.keys);
  } while (cursor !== 0);
}
