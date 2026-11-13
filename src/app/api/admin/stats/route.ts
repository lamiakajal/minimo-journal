import { requireAdmin } from "../../../../lib/auth";
import { getRepos } from "../../../../lib/db";
import { json, withErrorHandling } from "../../../../lib/http";

export const dynamic = "force-dynamic";

/** GET /api/admin/stats (administrator) - quick totals. */
export const GET = withErrorHandling(async (request: Request) => {
  await requireAdmin(request);
  const repos = await getRepos();
  const [users, posts, subscribers] = await Promise.all([
    repos.users.count(),
    repos.posts.count(),
    repos.subscribers.count(),
  ]);
  return json({ ok: true, storage: repos.kind, stats: { users, posts, subscribers } });
});
