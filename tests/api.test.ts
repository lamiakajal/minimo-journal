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

test("login, me and logout work together", async () => {
  await signUp("Eve", "eve@example.com");

  const wrong = await loginPost(request("/api/auth/login", { method: "POST", body: { email: "eve@example.com", password: "nope12345" } }), undefined);
  assert.equal(wrong.status, 401);
  const unknown = await loginPost(request("/api/auth/login", { method: "POST", body: { email: "ghost@example.com", password: "nope12345" } }), undefined);
  assert.equal(unknown.status, 401);
  assert.equal((await read(wrong)).error, (await read(unknown)).error); // same message: nothing leaks

  const ok = await loginPost(request("/api/auth/login", { method: "POST", body: { email: "eve@example.com", password: "pass12345" } }), undefined);
  assert.equal(ok.status, 200);
  const cookie = cookieFrom(ok);

  const me = await read(await meGet(request("/api/auth/me", { cookie }), undefined));
  assert.equal((me.user as { email: string }).email, "eve@example.com");
  assert.equal((await read(await meGet(request("/api/auth/me"), undefined))).user, null);

  const out = await logoutPost(request("/api/auth/logout", { method: "POST", cookie }), undefined);
  assert.match(out.headers.get("set-cookie") ?? "", /Max-Age=0/);
});

test("a forged or tampered session cookie is not accepted", async () => {
  const { cookie } = await signUp("Fay", "fay@example.com");
  const [name, token] = cookie.split("=");
  const tampered = `${name}=${token.slice(0, -3)}abc`;
  assert.equal((await read(await meGet(request("/api/auth/me", { cookie: tampered }), undefined))).user, null);
  assert.equal(
    (await likePost(request(`/api/posts/${SLUG}/like`, { method: "POST", cookie: tampered }), slugContext(SLUG))).status,
    401
  );
});

test("login is rate limited", async () => {
  process.env.RATE_LIMIT_MAX = "3";
  resetWriteLimiter();
  const attempt = () =>
    loginPost(request("/api/auth/login", { method: "POST", body: { email: "x@example.com", password: "whatever1" } }), undefined);
  await attempt();
  await attempt();
  await attempt();
  const blocked = await attempt();
  assert.equal(blocked.status, 429);
  assert.ok(blocked.headers.get("retry-after"));
  delete process.env.RATE_LIMIT_MAX;
});

test("posts: list, filter, search, paginate and read one", async () => {
  const all = await read(await postsGet(request("/api/posts?limit=24"), undefined));
  assert.equal(all.total, 9);

  const music = await read(await postsGet(request("/api/posts?category=music&limit=24"), undefined));
  assert.ok((music.items as { category: string }[]).every((item) => item.category === "music"));

  const search = await read(await postsGet(request("/api/posts?q=fog"), undefined));
  assert.ok((search.items as { slug: string }[]).some((item) => item.slug === "what-the-fog-taught-me-about-walking"));

  const pageTwo = await read(await postsGet(request("/api/posts?page=2&limit=4"), undefined));
  assert.equal(pageTwo.page, 2);

  const one = await read(await postGet(request(`/api/posts/${SLUG}`), slugContext(SLUG)));
  assert.equal((one.post as { slug: string }).slug, SLUG);
  assert.deepEqual(one.reactions, { likes: 0, liked: false, bookmarked: false });
  assert.equal((await postGet(request("/api/posts/missing"), slugContext("missing"))).status, 404);
});

test("likes and bookmarks need an account and toggle", async () => {
  assert.equal((await likePost(request(`/api/posts/${SLUG}/like`, { method: "POST" }), slugContext(SLUG))).status, 401);

  const { cookie } = await signUp("Gus", "gus@example.com");
  const liked = await read(await likePost(request(`/api/posts/${SLUG}/like`, { method: "POST", cookie }), slugContext(SLUG)));
  assert.deepEqual({ active: liked.active, count: liked.count }, { active: true, count: 1 });

  const saved = await read(await bookmarkPost(request(`/api/posts/${SLUG}/bookmark`, { method: "POST", cookie }), slugContext(SLUG)));
  assert.equal(saved.active, true);

  const detail = await read(await postGet(request(`/api/posts/${SLUG}`, { cookie }), slugContext(SLUG)));
  assert.deepEqual(detail.reactions, { likes: 1, liked: true, bookmarked: true });

  const bookmarks = await read(await bookmarksGet(request("/api/me/bookmarks", { cookie }), undefined));
  assert.deepEqual((bookmarks.items as { slug: string }[]).map((item) => item.slug), [SLUG]);

  const unliked = await read(await likePost(request(`/api/posts/${SLUG}/like`, { method: "POST", cookie }), slugContext(SLUG)));
  assert.equal(unliked.active, false);
  assert.equal((await likePost(request("/api/posts/missing/like", { method: "POST", cookie }), slugContext("missing"))).status, 404);
});

test("comments: anyone can read, readers write and delete their own, strangers cannot", async () => {
  assert.equal(
    (await commentsPost(request(`/api/posts/${SLUG}/comments`, { method: "POST", body: { body: "Hello there" } }), slugContext(SLUG))).status,
    401
  );

  const hana = await signUp("Hana", "hana@example.com");
  const ivan = await signUp("Ivan", "ivan@example.com");

  const created = await commentsPost(
    request(`/api/posts/${SLUG}/comments`, { method: "POST", cookie: hana.cookie, body: { body: "  A lovely read.  " } }),
    slugContext(SLUG)
  );
  assert.equal(created.status, 201);
  const comment = (await read(created)).comment as { id: string; authorName: string; body: string };
  assert.equal(comment.authorName, "Hana");
  assert.equal(comment.body, "A lovely read.");

  const invalid = await commentsPost(
    request(`/api/posts/${SLUG}/comments`, { method: "POST", cookie: hana.cookie, body: { body: " " } }),
    slugContext(SLUG)
  );
  assert.equal(invalid.status, 422);

  const listed = await read(await commentsGet(request(`/api/posts/${SLUG}/comments`), slugContext(SLUG)));
  assert.ok((listed.total as number) >= 1);

  const stranger = await commentDelete(request(`/api/comments/${comment.id}`, { method: "DELETE", cookie: ivan.cookie }), idContext(comment.id));
  assert.equal(stranger.status, 403);
  const owner = await commentDelete(request(`/api/comments/${comment.id}`, { method: "DELETE", cookie: hana.cookie }), idContext(comment.id));
  assert.equal(owner.status, 200);
  const gone = await commentDelete(request(`/api/comments/${comment.id}`, { method: "DELETE", cookie: hana.cookie }), idContext(comment.id));
  assert.equal(gone.status, 404);
});

test("admin: only administrators can publish, delete and read stats", async () => {
  const reader = await signUp("Jo", "jo@example.com");
  const article = {
    slug: "written-through-the-api",
    title: "Written through the API",
    excerpt: "A short summary for the new story.",
    category: "lifestyle",
    cover: { src: "/photos/box-2.jpg", alt: "A cup of coffee", width: 420, height: 280 },
    authorId: "lamia",
    publishedAt: "2026-11-09",
    body: [{ type: "p", text: "The first paragraph of a brand new story." }],
  };

  assert.equal((await postsPost(request("/api/posts", { method: "POST", body: article }), undefined)).status, 401);
  assert.equal((await postsPost(request("/api/posts", { method: "POST", body: article, cookie: reader.cookie }), undefined)).status, 403);
  assert.equal((await statsGet(request("/api/admin/stats", { cookie: reader.cookie }), undefined)).status, 403);

  // Administrators are created by the seed script, never through the public sign-up
  const repos = await getRepos();
  await repos.users.create({ name: "Root", email: "root@example.com", passwordHash: await hashPassword("admin12345"), role: "admin" });
  const login = await loginPost(request("/api/auth/login", { method: "POST", body: { email: "root@example.com", password: "admin12345" } }), undefined);
  const cookie = cookieFrom(login);

  const created = await postsPost(request("/api/posts", { method: "POST", body: article, cookie }), undefined);
  assert.equal(created.status, 201);
  assert.ok(((await read(created)).post as { readMinutes: number }).readMinutes >= 1);
  assert.equal((await postsPost(request("/api/posts", { method: "POST", body: article, cookie }), undefined)).status, 200); // replaced

  const invalid = await postsPost(request("/api/posts", { method: "POST", body: { ...article, slug: "Bad Slug" }, cookie }), undefined);
  assert.equal(invalid.status, 422);

  const stats = await read(await statsGet(request("/api/admin/stats", { cookie }), undefined));
  assert.ok((stats.stats as { posts: number }).posts >= 10);

  assert.equal((await postDelete(request(`/api/posts/${article.slug}`, { method: "DELETE", cookie }), slugContext(article.slug))).status, 200);
  assert.equal((await postDelete(request(`/api/posts/${article.slug}`, { method: "DELETE", cookie }), slugContext(article.slug))).status, 404);
});

test("newsletter: subscribes once, reports duplicates and ignores bots", async () => {
  const first = await newsletterPost(request("/api/newsletter", { method: "POST", body: { email: "reader@example.com" } }), undefined);
  assert.equal(first.status, 201);
  const second = await newsletterPost(request("/api/newsletter", { method: "POST", body: { email: "READER@example.com" } }), undefined);
  assert.equal(second.status, 200);
  assert.equal((await read(second)).alreadySubscribed, true);

  assert.equal((await newsletterPost(request("/api/newsletter", { method: "POST", body: { email: "bad" } }), undefined)).status, 422);

  const bot = await newsletterPost(request("/api/newsletter", { method: "POST", body: { email: "bot@example.com", website: "http://spam" } }), undefined);
  assert.equal(bot.status, 201);
  const again = await newsletterPost(request("/api/newsletter", { method: "POST", body: { email: "bot@example.com" } }), undefined);
  assert.equal(again.status, 201); // the bot was never stored
});

test("bad bodies are rejected cleanly", async () => {
  assert.equal((await registerPost(request("/api/auth/register", { method: "POST", body: "{oops" }), undefined)).status, 400);
  assert.equal(
    (await registerPost(request("/api/auth/register", { method: "POST", body: "{}", headers: { "content-type": "text/plain" } }), undefined)).status,
    415
  );
  assert.equal(
    (await registerPost(request("/api/auth/register", { method: "POST", body: { name: "x".repeat(20000) } }), undefined)).status,
    413
  );
});
