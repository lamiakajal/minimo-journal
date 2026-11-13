import { json } from "../../../lib/http";
import { getRepos } from "../../../lib/db";

export const dynamic = "force-dynamic";

/** GET /api/health - liveness probe. `storage` tells whether MongoDB or the demo database is active. */
export async function GET(): Promise<Response> {
  const repos = await getRepos();
  return json({
    ok: true,
    status: "healthy",
    storage: repos.kind,
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
}
