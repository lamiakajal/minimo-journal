import { SESSION_COOKIE, isProduction } from "./config";

/** Parse the Cookie request header into a plain object. */
export function parseCookies(header: string | null): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!header) return cookies;
  for (const part of header.split(";")) {
    const index = part.indexOf("=");
    if (index === -1) continue;
    const name = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (name) cookies[name] = decodeURIComponent(value);
  }
  return cookies;
}

/** The login token sent by the browser, if any. */
export function readSessionToken(request: Request): string | null {
  return parseCookies(request.headers.get("cookie"))[SESSION_COOKIE] ?? null;
}

/** Set-Cookie value for a login: httpOnly (invisible to JavaScript), SameSite=Lax, Secure in production. */
export function sessionCookie(token: string, maxAgeSeconds: number): string {
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (isProduction()) parts.push("Secure");
  return parts.join("; ");
}

/** Set-Cookie value that removes the login cookie. */
export function clearedSessionCookie(): string {
  return sessionCookie("", 0);
}
