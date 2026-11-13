import { getMongoUri } from "../config";
import { createMemoryRepos } from "./memoryRepos";
import type { Repos } from "./types";

export type { PostPage, PostQuery, ReactionKind, Repos, UserRecord } from "./types";

const globalForRepos = globalThis as typeof globalThis & { _minimoRepos?: Promise<Repos> };

async function createRepos(): Promise<Repos> {
  if (getMongoUri()) {
    // Imported lazily so Mongoose is only loaded when a database is configured
    const [{ connectMongo }, { getModels }, { createMongoRepos }] = await Promise.all([
      import("./connection"),
      import("./mongoModels"),
      import("./mongoRepos"),
    ]);
    const models = getModels();
    return createMongoRepos(models, async () => {
      await connectMongo();
    });
  }
  return createMemoryRepos();
}

/**
 * The active repositories: MongoDB when MONGODB_URI is set, otherwise an in-memory
 * demo database. The instance is cached for the lifetime of the process.
 */
export function getRepos(): Promise<Repos> {
  globalForRepos._minimoRepos ??= createRepos().catch((error: unknown) => {
    globalForRepos._minimoRepos = undefined;
    throw error;
  });
  return globalForRepos._minimoRepos;
}
