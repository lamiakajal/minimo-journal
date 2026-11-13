import { randomBytes } from "node:crypto";

/**
 * Central place for reading runtime configuration.
 * Values are read lazily (inside functions) so tests can change process.env.
 */

export const SESSION_COOKIE = "minimo_session";

/** Maximum accepted size of a JSON request body, in bytes. */
export const MAX_BODY_BYTES = 16 * 1024;

export function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}

/** MongoDB connection string (empty string = demo mode with an in-memory database). */
export function getMongoUri(): string {
  return process.env.MONGODB_URI?.trim() ?? "";
}

export function getMongoDbName(): string {
  return process.env.MONGODB_DB?.trim() || "minimo";
}

/** Days a login stays valid. */
export function getSessionDays(): number {
  const value = Number.parseInt(process.env.SESSION_DAYS ?? "", 10);
  return Number.isFinite(value) && value > 0 ? Math.min(value, 90) : 7;
}

/** Maximum write requests per minute per IP. */
export function getRateLimitMax(): number {
  const value = Number.parseInt(process.env.RATE_LIMIT_MAX ?? "", 10);
  return Number.isFinite(value) && value > 0 ? value : 10;
}

const globalForSecret = globalThis as typeof globalThis & { _minimoDevSecret?: string };

/**
 * The secret that signs login tokens.
 * Production refuses to start without a strong one; development falls back to a
 * random secret that lasts until the server restarts.
 */
export function getJwtSecret(): string {
  const configured = process.env.JWT_SECRET?.trim() ?? "";
  if (configured.length >= 32) return configured;
  if (isProduction()) {
    throw new Error("JWT_SECRET must be set to at least 32 characters in production. Run `npm run keygen`.");
  }
  globalForSecret._minimoDevSecret ??= randomBytes(32).toString("hex");
  return globalForSecret._minimoDevSecret;
}
