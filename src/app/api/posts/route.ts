import { estimateReadMinutes } from "../../../content/posts";
import { requireAdmin } from "../../../lib/auth";
import { getRepos } from "../../../lib/db";
import { assertSameOrigin, errorResponse, json, readJson, withErrorHandling } from "../../../lib/http";
import { enforceWriteLimit } from "../../../lib/limiters";
import { parsePaging, parseWith, postSchema } from "../../../lib/validation";
import { CATEGORIES, type Category } from "../../../types";

export const dynamic = "force-dynamic";

const isCategory = (value: string | null): value is Category => CATEGORIES.some((item) => item === value);

/** GET /api/posts?category=music&q=vinyl&page=1&limit=6 - published articles, newest first. */
export const GET = withErrorHandling(async (request: Request) => {
  const params = new URL(request.url).searchParams;
  const { page, limit } = parsePaging(params);
  const category = params.get("category");
  const q = params.get("q")?.trim().slice(0, 80);

  const result = await (await getRepos()).posts.list({
    category: isCategory(category) ? category : undefined,
    q: q || undefined,
    page,
    limit,
  });
  return json({ ok: true, ...result });
});

/** POST /api/posts (administrator) - publish a new article or replace one with the same slug. */
export const POST = withErrorHandling(async (request: Request) => {
  assertSameOrigin(request);
  await requireAdmin(request);
  enforceWriteLimit(request, "posts");

  const parsed = parseWith(postSchema, await readJson(request));
  if (!parsed.ok) return errorResponse(422, "The article is not valid.", parsed.errors);

  const post = { ...parsed.data, readMinutes: estimateReadMinutes(parsed.data.body) };
  const { created } = await (await getRepos()).posts.upsert(post);
  return json({ ok: true, post }, { status: created ? 201 : 200 });
});
