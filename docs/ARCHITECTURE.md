# Architecture

```text
Browser ──► Next.js App Router
              ├─ Pages (Server Components, static or revalidated every 5 minutes)
              ├─ Client islands (reactions, comments, carousels, forms)
              └─ API route handlers (src/app/api)
                        │
                        ▼
              getRepos()  ──►  MongoDB through Mongoose   (MONGODB_URI is set)
                          └►  in-memory demo database     (no database configured)
```

## Rendering strategy

- **Pages are static or ISR.** The home page and articles are rendered on the server and revalidated every five
  minutes, so they are fast and new articles show up without a redeploy.
- **Who is signed in is a client concern.** `AuthProvider` asks `/api/auth/me` once, so cached pages never depend on cookies.
  Only `/account` is rendered per request.
- **A database outage does not break reading.** `src/lib/posts.ts` falls back to the built-in launch issue.

## The data layer

`src/lib/db/types.ts` defines one `Repos` interface (users, posts, comments, reactions, subscribers).
Two implementations exist and are tested with the **same contract tests** (`tests/repos.test.ts`):

| Implementation | File | Used when |
| -------------- | ---- | --------- |
| Mongoose | `mongoModels.ts`, `mongoRepos.ts` | `MONGODB_URI` is set |
| In-memory | `memoryRepos.ts` | no connection string (demo mode and tests) |

`mongoModels.ts` describes only the few model methods the app needs (`LooseModel`), which keeps Mongoose's heavy
generics out of the rest of the code and lets the repositories be tested with a tiny fake (`tests/helpers/fakeModels.ts`).
The first time the posts collection is empty, the launch issue from `src/content` is inserted automatically.

## Request pipeline

Every write route follows the same steps:

1. `assertSameOrigin` blocks cross-site browser requests.
2. `requireUser` / `requireAdmin` verifies the JWT cookie and loads the user again from the database.
3. `enforceWriteLimit` applies the per-IP rate limit.
4. `readJson` checks type and size, then a Zod schema validates and cleans the input.
5. The repository performs the change.
6. `withErrorHandling` turns `HttpError`s into JSON and hides unexpected errors.

## Testing

Tests use Node's built-in runner through `tsx`. API tests call the route handlers directly with real `Request`
objects, so cookies, status codes and validation are exercised end to end without starting a server.
