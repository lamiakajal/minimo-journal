import { requireUser } from "../../../../lib/auth";
import { getRepos } from "../../../../lib/db";
import { HttpError, assertSameOrigin, json, withErrorHandling } from "../../../../lib/http";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/** DELETE /api/comments/:id - delete your own comment (administrators can delete any). */
export const DELETE = withErrorHandling<RouteContext>(async (request, context) => {
  assertSameOrigin(request);
  const user = await requireUser(request);
  const { id } = await context.params;

  const repos = await getRepos();
  const comment = await repos.comments.findById(id);
  if (!comment) throw new HttpError(404, "Comment not found");
  if (comment.userId !== user.id && user.role !== "admin") {
    throw new HttpError(403, "You can only delete your own comments.");
  }

  await repos.comments.remove(id);
  return json({ ok: true });
});
