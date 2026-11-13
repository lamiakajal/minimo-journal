import { issueSession, toPublicUser } from "../../../../lib/auth";
import { getRepos } from "../../../../lib/db";
import { assertSameOrigin, errorResponse, json, readJson, withErrorHandling } from "../../../../lib/http";
import { enforceWriteLimit } from "../../../../lib/limiters";
import { hashPassword, verifyPassword } from "../../../../lib/password";
import { loginSchema, parseWith } from "../../../../lib/validation";

export const dynamic = "force-dynamic";

// Checked when the email is unknown, so "no such user" and "wrong password" take equally long
let dummyHash: Promise<string> | undefined;

/** POST /api/auth/login - sign in with email and password. */
export const POST = withErrorHandling(async (request: Request) => {
  assertSameOrigin(request);
  enforceWriteLimit(request, "login");

  const parsed = parseWith(loginSchema, await readJson(request));
  if (!parsed.ok) return errorResponse(422, "Please fix the highlighted fields.", parsed.errors);
  const { email, password } = parsed.data;

  const repos = await getRepos();
  const record = await repos.users.findByEmail(email);
  dummyHash ??= hashPassword("minimo-timing-guard");
  const valid = await verifyPassword(password, record ? record.passwordHash : await dummyHash);

  // One generic message: never reveal which half of the credentials was wrong
  if (!record || !valid) return errorResponse(401, "Email or password is incorrect.");

  const user = toPublicUser(record);
  const { cookie } = issueSession(user);
  return json({ ok: true, user }, { headers: { "Set-Cookie": cookie } });
});
