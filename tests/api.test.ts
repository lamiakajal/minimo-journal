import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { GET as healthGet } from "../src/app/api/health/route";
import { POST as registerPost } from "../src/app/api/auth/register/route";
import { POST as loginPost } from "../src/app/api/auth/login/route";
import { POST as logoutPost } from "../src/app/api/auth/logout/route";
import { GET as meGet } from "../src/app/api/auth/me/route";
import { GET as postsGet, POST as postsPost } from "../src/app/api/posts/route";
import { DELETE as postDelete, GET as postGet } from "../src/app/api/posts/[slug]/route";
import { POST as likePost } from "../src/app/api/posts/[slug]/like/route";
import { POST as bookmarkPost } from "../src/app/api/posts/[slug]/bookmark/route";
import { GET as commentsGet, POST as commentsPost } from "../src/app/api/posts/[slug]/comments/route";
import { DELETE as commentDelete } from "../src/app/api/comments/[id]/route";
import { GET as bookmarksGet } from "../src/app/api/me/bookmarks/route";
import { POST as newsletterPost } from "../src/app/api/newsletter/route";
import { GET as statsGet } from "../src/app/api/admin/stats/route";
import { getRepos } from "../src/lib/db";
import { hashPassword } from "../src/lib/password";
import { resetWriteLimiter } from "../src/lib/limiters";

const SLUG = "the-perfect-weekend-getaway";

interface Body {
  ok: boolean;
  [key: string]: unknown;
}

const read = async (response: Response): Promise<Body> => (await response.json()) as Body;
const slugContext = (slug: string) => ({ params: Promise.resolve({ slug }) });
const idContext = (id: string) => ({ params: Promise.resolve({ id }) });

function request(url: string, init: { method?: string; body?: unknown; cookie?: string; headers?: Record<string, string> } = {}): Request {
  const headers: Record<string, string> = {
    host: "localhost",
    "x-forwarded-for": "9.9.9.9",
    ...(init.body !== undefined ? { "content-type": "application/json" } : {}),
    ...(init.cookie ? { cookie: init.cookie } : {}),
    ...init.headers,
  };
  return new Request(`http://localhost${url}`, {
    method: init.method ?? "GET",
    headers,
    body: init.body === undefined ? undefined : typeof init.body === "string" ? init.body : JSON.stringify(init.body),
  });
}

/** "minimo_session=..." taken from a Set-Cookie header, ready to send back as a Cookie header. */
function cookieFrom(response: Response): string {
  const setCookie = response.headers.get("set-cookie") ?? "";
  return setCookie.split(";")[0];
}

async function signUp(name: string, email: string): Promise<{ cookie: string; id: string }> {
  const response = await registerPost(request("/api/auth/register", { method: "POST", body: { name, email, password: "pass12345" } }), undefined);
  assert.equal(response.status, 201);
  const body = await read(response);
  return { cookie: cookieFrom(response), id: (body.user as { id: string }).id };
}

before(() => {
  process.env.JWT_SECRET = "a-test-secret-that-is-long-enough-123456";
  delete process.env.MONGODB_URI;
});
after(() => {
  delete process.env.JWT_SECRET;
  delete process.env.RATE_LIMIT_MAX;
});
beforeEach(() => resetWriteLimiter());

test("health reports the demo database", async () => {
  const body = await read(await healthGet());
  assert.equal(body.status, "healthy");
  assert.equal(body.storage, "memory");
});

test("register: creates an account, sets a secure session cookie and never returns the hash", async () => {
  const response = await registerPost(
    request("/api/auth/register", { method: "POST", body: { name: "Ann", email: "ann@example.com", password: "pass12345" } }),
    undefined
  );
  assert.equal(response.status, 201);
  const setCookie = response.headers.get("set-cookie") ?? "";
  assert.match(setCookie, /^minimo_session=/);
  assert.match(setCookie, /HttpOnly/);
  assert.match(setCookie, /SameSite=Lax/);

  const body = await read(response);
  const user = body.user as Record<string, unknown>;
  assert.equal(user.email, "ann@example.com");
  assert.equal(user.role, "reader");
  assert.equal("passwordHash" in user, false);
});

test("register: rejects duplicates, weak passwords and cross-origin requests", async () => {
  await signUp("Bob", "bob@example.com");
  const duplicate = await registerPost(
    request("/api/auth/register", { method: "POST", body: { name: "Bob", email: "BOB@example.com", password: "pass12345" } }),
    undefined
  );
  assert.equal(duplicate.status, 409);

  const weak = await registerPost(
    request("/api/auth/register", { method: "POST", body: { name: "Cy", email: "cy@example.com", password: "short" } }),
    undefined
  );
  assert.equal(weak.status, 422);
  assert.ok((await read(weak)).details);

  const foreign = await registerPost(
    request("/api/auth/register", {
      method: "POST",
      body: { name: "Di", email: "di@example.com", password: "pass12345" },
      headers: { origin: "https://evil.example" },
    }),
    undefined
  );
  assert.equal(foreign.status, 403);
});

