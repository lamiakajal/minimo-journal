import { authenticate, requireAdmin } from "../../../../lib/auth";
import { getRepos } from "../../../../lib/db";
import { HttpError, assertSameOrigin, json, withErrorHandling } from "../../../../lib/http";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ slug: string }>;
}

/** GET /api/posts/:slug - one article with its likes, the viewer's reactions and the comment count. */
export const GET = withErrorHandling<RouteContext>(async (request, context) => {
  const { slug } = await context.params;
  const repos = await getRepos();

  const post = await repos.posts.bySlug(slug);
  if (!post) throw new HttpError(404, "Article not found");

  const viewer = await authenticate(request);
  const [reactions, commentCount] = await Promise.all([
    repos.reactions.state(slug, viewer?.id),
    repos.comments.countByPost(slug),
  ]);
  return json({ ok: true, post, reactions, commentCount });
});

/** DELETE /api/posts/:slug (administrator) - remove an article. */
export const DELETE = withErrorHandling<RouteContext>(async (request, context) => {
  assertSameOrigin(request);
  await requireAdmin(request);
  const { slug } = await context.params;

  const removed = await (await getRepos()).posts.remove(slug);
  if (!removed) throw new HttpError(404, "Article not found");
  return json({ ok: true });
});
