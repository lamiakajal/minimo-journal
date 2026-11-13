import { issueSession, toPublicUser } from "../../../../lib/auth";
import { getRepos } from "../../../../lib/db";
import { assertSameOrigin, errorResponse, json, readJson, withErrorHandling } from "../../../../lib/http";
import { enforceWriteLimit } from "../../../../lib/limiters";
import { hashPassword } from "../../../../lib/password";
import { parseWith, registerSchema } from "../../../../lib/validation";

export const dynamic = "force-dynamic";

/** POST /api/auth/register - create a reader account and sign in. */
export const POST = withErrorHandling(async (request: Request) => {
  assertSameOrigin(request);
  enforceWriteLimit(request, "register");

  const parsed = parseWith(registerSchema, await readJson(request));
  if (!parsed.ok) return errorResponse(422, "Please fix the highlighted fields.", parsed.errors);
  const { name, email, password } = parsed.data;

  const repos = await getRepos();
  if (await repos.users.findByEmail(email)) {
    return errorResponse(409, "An account with this email already exists.", { email: "This email is already registered" });
  }

  const user = toPublicUser(
    await repos.users.create({ name, email, passwordHash: await hashPassword(password), role: "reader" })
  );
  const { cookie } = issueSession(user);
  return json({ ok: true, user }, { status: 201, headers: { "Set-Cookie": cookie } });
});
