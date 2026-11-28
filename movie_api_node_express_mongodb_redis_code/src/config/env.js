import "dotenv/config";
export const env = {
  port: Number(process.env.PORT || 3000),
  mongoUri: process.env.MONGODB_URI || "mongodb://localhost:27017/movie_lab",
  mongoMaxPoolSize: Number(process.env.MONGO_MAX_POOL_SIZE || 20),
  mongoMinPoolSize: Number(process.env.MONGO_MIN_POOL_SIZE || 5),
  mongoServerSelectionTimeoutMS: Number(
    process.env.MONGO_SERVER_SELECTION_TIMEOUT_MS || 5000,
  ),
  mongoSocketTimeoutMS: Number(process.env.MONGO_SOCKET_TIMEOUT_MS || 45000),
  redisUrl: process.env.REDIS_URL || "redis://localhost:6379",
  cacheTtl: Number(process.env.CACHE_TTL_SECONDS || 60),
};
