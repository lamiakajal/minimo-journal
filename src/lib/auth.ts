import { getJwtSecret, getSessionDays } from "./config";
import { readSessionToken, sessionCookie } from "./cookies";
import { getRepos, type UserRecord } from "./db";
import { HttpError } from "./http";
import { signToken, verifyToken } from "./jwt";
import type { PublicUser } from "../types";

/** Remove the secret hash before a user is sent anywhere. */
export function toPublicUser(user: UserRecord): PublicUser {
  return { id: user.id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt };
}

/** Create a login token for `user` and the matching Set-Cookie header value. */
export function issueSession(user: PublicUser): { token: string; cookie: string } {
  const maxAge = getSessionDays() * 24 * 60 * 60;
  const token = signToken({ sub: user.id, name: user.name, role: user.role }, getJwtSecret(), maxAge);
  return { token, cookie: sessionCookie(token, maxAge) };
}

/** Resolve a raw token to a user. Returns null for forged, expired or orphaned tokens. */
export async function userFromToken(token: string | null): Promise<PublicUser | null> {
  if (!token) return null;
  const payload = verifyToken(token, getJwtSecret());
  if (!payload) return null;
  // Look the user up again so deleted accounts lose access immediately
  const user = await (await getRepos()).users.findById(payload.sub);
  return user ? toPublicUser(user) : null;
}

/** The signed-in user of this request, or null. */
export function authenticate(request: Request): Promise<PublicUser | null> {
  return userFromToken(readSessionToken(request));
}

/** Require a signed-in user, or throw 401. */
export async function requireUser(request: Request): Promise<PublicUser> {
  const user = await authenticate(request);
  if (!user) throw new HttpError(401, "Please sign in to continue.");
  return user;
}

/** Require a signed-in administrator, or throw 401 / 403. */
export async function requireAdmin(request: Request): Promise<PublicUser> {
  const user = await requireUser(request);
  if (user.role !== "admin") throw new HttpError(403, "Administrator access required.");
  return user;
}
