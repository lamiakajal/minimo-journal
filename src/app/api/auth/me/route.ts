import { authenticate } from "../../../../lib/auth";
import { json, withErrorHandling } from "../../../../lib/http";

export const dynamic = "force-dynamic";

/** GET /api/auth/me - the signed-in user, or null. Never an error: it is how the UI asks "am I logged in?". */
export const GET = withErrorHandling(async (request: Request) => {
  return json({ ok: true, user: await authenticate(request) });
});
