import { createHmac, timingSafeEqual } from "node:crypto";
import type { Role } from "../types";

/**
 * Minimal JSON Web Token (JWT) support using HMAC-SHA256 (HS256).
 *
 * Only HS256 is ever accepted: the algorithm is fixed in code and the header of an
 * incoming token is never trusted, which rules out the classic "alg: none" attack.
 */

export interface TokenClaims {
  /** Subject: the user id. */
  sub: string;
  name: string;
  role: Role;
}

export interface TokenPayload extends TokenClaims {
  iat: number;
  exp: number;
}

const HEADER = { alg: "HS256", typ: "JWT" } as const;
const encode = (value: string | Buffer): string => Buffer.from(value).toString("base64url");

function sign(data: string, secret: string): Buffer {
  return createHmac("sha256", secret).update(data).digest();
}

const nowInSeconds = (): number => Math.floor(Date.now() / 1000);

/** Create a signed token that expires after `ttlSeconds`. */
export function signToken(
  claims: TokenClaims,
  secret: string,
  ttlSeconds: number,
  now: number = nowInSeconds()
): string {
  const payload: TokenPayload = { ...claims, iat: now, exp: now + ttlSeconds };
  const body = `${encode(JSON.stringify(HEADER))}.${encode(JSON.stringify(payload))}`;
  return `${body}.${encode(sign(body, secret))}`;
}

function isPayload(value: unknown): value is TokenPayload {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.sub === "string" &&
    typeof record.name === "string" &&
    (record.role === "reader" || record.role === "admin") &&
    typeof record.iat === "number" &&
    typeof record.exp === "number"
  );
}

/** Verify a token. Returns its payload, or null when it is malformed, forged or expired. */
export function verifyToken(token: string, secret: string, now: number = nowInSeconds()): TokenPayload | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [header, payload, signature] = parts;

  // Re-compute the signature ourselves and compare in constant time
  const expected = sign(`${header}.${payload}`, secret);
  const received = Buffer.from(signature, "base64url");
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) return null;

  try {
    const decodedHeader: unknown = JSON.parse(Buffer.from(header, "base64url").toString("utf8"));
    if (typeof decodedHeader !== "object" || decodedHeader === null) return null;
    if ((decodedHeader as Record<string, unknown>).alg !== HEADER.alg) return null;

    const claims: unknown = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!isPayload(claims) || claims.exp <= now) return null;
    return claims;
  } catch {
    return null;
  }
}
