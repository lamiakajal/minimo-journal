import { requireUser } from "../../../../lib/auth";
import { getRepos } from "../../../../lib/db";
import { json, withErrorHandling } from "../../../../lib/http";
import type { Post } from "../../../../types";

export const dynamic = "force-dynamic";

/** GET /api/me/bookmarks - the articles you saved for later. */
export const GET = withErrorHandling(async (request: Request) => {
  const user = await requireUser(request);
  const repos = await getRepos();

  const slugs = await repos.reactions.bookmarkedSlugs(user.id);
  const found = await Promise.all(slugs.map((slug) => repos.posts.bySlug(slug)));
  const items = found.filter((post): post is Post => post !== null);
  return json({ ok: true, total: items.length, items });
});
