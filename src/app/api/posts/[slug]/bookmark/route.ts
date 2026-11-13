import { requireUser } from "../../../../../lib/auth";
import { getRepos } from "../../../../../lib/db";
import { HttpError, assertSameOrigin, json, withErrorHandling } from "../../../../../lib/http";
import { enforceWriteLimit } from "../../../../../lib/limiters";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ slug: string }>;
}

/** POST /api/posts/:slug/bookmark - toggle your bookmark on an article (sign-in required). */
export const POST = withErrorHandling<RouteContext>(async (request, context) => {
  assertSameOrigin(request);
  const user = await requireUser(request);
  enforceWriteLimit(request, "bookmark");
  const { slug } = await context.params;

  const repos = await getRepos();
  if (!(await repos.posts.bySlug(slug))) throw new HttpError(404, "Article not found");

  const result = await repos.reactions.toggle("bookmark", slug, user.id);
  return json({ ok: true, ...result });
});
