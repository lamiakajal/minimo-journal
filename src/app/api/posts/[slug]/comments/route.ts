import { requireUser } from "../../../../../lib/auth";
import { getRepos } from "../../../../../lib/db";
import { HttpError, assertSameOrigin, errorResponse, json, readJson, withErrorHandling } from "../../../../../lib/http";
import { enforceWriteLimit } from "../../../../../lib/limiters";
import { commentSchema, parseWith } from "../../../../../lib/validation";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ slug: string }>;
}

/** GET /api/posts/:slug/comments?limit=50&offset=0 - public, newest first. */
export const GET = withErrorHandling<RouteContext>(async (request, context) => {
  const { slug } = await context.params;
  const params = new URL(request.url).searchParams;
  const limit = Math.min(Math.max(Number.parseInt(params.get("limit") ?? "", 10) || 50, 1), 100);
  const offset = Math.max(Number.parseInt(params.get("offset") ?? "", 10) || 0, 0);

  const repos = await getRepos();
  const [items, total] = await Promise.all([
    repos.comments.listByPost(slug, { limit, offset }),
    repos.comments.countByPost(slug),
  ]);
  return json({ ok: true, total, items });
});

/** POST /api/posts/:slug/comments - add a comment (sign-in required). */
export const POST = withErrorHandling<RouteContext>(async (request, context) => {
  assertSameOrigin(request);
  const user = await requireUser(request);
  enforceWriteLimit(request, "comment");
  const { slug } = await context.params;

  const parsed = parseWith(commentSchema, await readJson(request));
  if (!parsed.ok) return errorResponse(422, "Please check your comment.", parsed.errors);

  const repos = await getRepos();
  if (!(await repos.posts.bySlug(slug))) throw new HttpError(404, "Article not found");

  const comment = await repos.comments.create({ slug, userId: user.id, authorName: user.name, body: parsed.data.body });
  return json({ ok: true, comment }, { status: 201 });
});
