import { clearedSessionCookie } from "../../../../lib/cookies";
import { assertSameOrigin, json, withErrorHandling } from "../../../../lib/http";

export const dynamic = "force-dynamic";

/** POST /api/auth/logout - remove the login cookie. */
export const POST = withErrorHandling(async (request: Request) => {
  assertSameOrigin(request);
  return json({ ok: true }, { headers: { "Set-Cookie": clearedSessionCookie() } });
});
