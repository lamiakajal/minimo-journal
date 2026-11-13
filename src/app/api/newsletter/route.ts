import { getRepos } from "../../../lib/db";
import { assertSameOrigin, errorResponse, json, readJson, withErrorHandling } from "../../../lib/http";
import { enforceWriteLimit } from "../../../lib/limiters";
import { newsletterSchema, parseWith } from "../../../lib/validation";

export const dynamic = "force-dynamic";

/** POST /api/newsletter - subscribe to the Sunday Letter (idempotent). */
export const POST = withErrorHandling(async (request: Request) => {
  assertSameOrigin(request);
  enforceWriteLimit(request, "newsletter");

  const parsed = parseWith(newsletterSchema, await readJson(request));
  if (!parsed.ok) return errorResponse(422, "Please enter a valid email address.", parsed.errors);

  // Honeypot filled in: pretend it worked so bots learn nothing
  if (parsed.data.website) return json({ ok: true, message: "Thank you! See you on Sunday." }, { status: 201 });

  const { created } = await (await getRepos()).subscribers.insertUnique(parsed.data.email);
  return json(
    {
      ok: true,
      alreadySubscribed: !created,
      message: created ? "Thank you! See you on Sunday." : "You are already on the list.",
    },
    { status: created ? 201 : 200 }
  );
});
