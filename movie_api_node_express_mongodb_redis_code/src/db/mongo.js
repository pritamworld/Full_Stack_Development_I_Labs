import mongoose from "mongoose";
import { env } from "../config/env.js";

export async function connectMongo() {
  await mongoose.connect(env.mongoUri, {
    maxPoolSize: env.mongoMaxPoolSize,
    minPoolSize: env.mongoMinPoolSize,
    maxIdleTimeMS: 30000,
    serverSelectionTimeoutMS: env.mongoServerSelectionTimeoutMS,
    socketTimeoutMS: env.mongoSocketTimeoutMS,
  });
  console.log("MongoDB connected");
}

export async function disconnectMongo() {
  await mongoose.disconnect();
}
