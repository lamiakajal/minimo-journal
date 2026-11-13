import mongoose from "mongoose";
import { getMongoDbName, getMongoUri } from "../config";

/**
 * The connection promise is cached on globalThis, so hot reloads in development
 * and warm serverless invocations reuse one connection instead of opening many.
 */
const globalForMongoose = globalThis as typeof globalThis & {
  _minimoMongoose?: Promise<typeof mongoose>;
};

export function connectMongo(): Promise<typeof mongoose> {
  const uri = getMongoUri();
  if (!uri) return Promise.reject(new Error("MONGODB_URI is not set"));

  globalForMongoose._minimoMongoose ??= mongoose
    .connect(uri, { dbName: getMongoDbName(), serverSelectionTimeoutMS: 8000 })
    .catch((error: unknown) => {
      globalForMongoose._minimoMongoose = undefined; // allow a retry on the next request
      throw error;
    });
  return globalForMongoose._minimoMongoose;
}
