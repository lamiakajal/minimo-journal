# API Reference

All endpoints live under `/api`, return JSON and use the same envelope:

```json
{ "ok": true, "...": "payload" }
```

Errors:

```json
{ "ok": false, "error": "Please fix the highlighted fields.", "details": { "email": "Please enter a valid email address" } }
```

| Status | Meaning |
| ------ | ------- |
| 200 / 201 | Success |
| 400 | Body is not valid JSON |
| 401 | Not signed in, or wrong credentials |
| 403 | Not allowed (cross-origin request, not an administrator, not your comment) |
| 404 | Article or comment not found |
| 409 | Email already registered |
| 413 | Body larger than 16 KB |
| 415 | `Content-Type` is not `application/json` |
| 422 | Validation failed (see `details`) |
| 429 | Rate limit exceeded (see the `Retry-After` header) |

## Account

| Endpoint | Body | Result |
| -------- | ---- | ------ |
| `POST /api/auth/register` | `{ name, email, password }` | `201 { user }` and the session cookie |
| `POST /api/auth/login` | `{ email, password }` | `200 { user }` and the session cookie |
| `POST /api/auth/logout` | none | clears the cookie |
| `GET /api/auth/me` | none | `{ user }` or `{ user: null }` |

Password rules: 8 to 72 characters, with letters and at least one number.

## Articles

### `GET /api/posts?category=music&q=vinyl&page=1&limit=6`
`{ items, total, page, pages }`, newest first. `category` is one of `lifestyle`, `photodiary`, `music`, `travel`.
`limit` is at most 24.

### `GET /api/posts/:slug`
`{ post, reactions: { likes, liked, bookmarked }, commentCount }`. `liked` and `bookmarked` describe the signed-in viewer.

### `POST /api/posts` (administrator)
Publishes an article, or replaces the one with the same `slug`. See [AUTH.md](AUTH.md) for a complete example.
Body blocks: `{type:"p"|"h2", text}`, `{type:"quote", text, cite?}`, `{type:"image", src, alt, caption}`.
`readMinutes` is calculated by the server.

### `DELETE /api/posts/:slug` (administrator)

## Reactions and comments

| Endpoint | Auth | Description |
| -------- | ---- | ----------- |
| `POST /api/posts/:slug/like` | reader | Toggle your like: `{ active, count }` |
| `POST /api/posts/:slug/bookmark` | reader | Toggle your bookmark: `{ active, count }` |
| `GET /api/posts/:slug/comments?limit=50&offset=0` | public | `{ total, items }`, newest first |
| `POST /api/posts/:slug/comments` | reader | Body `{ body }` (2 to 1000 characters) |
| `DELETE /api/comments/:id` | owner or admin | Remove a comment |
| `GET /api/me/bookmarks` | reader | `{ total, items }` |

## Other

| Endpoint | Description |
| -------- | ----------- |
| `POST /api/newsletter` | Body `{ email }`. Subscribing twice is safe (`alreadySubscribed: true`) |
| `GET /api/health` | `{ status, storage }` where `storage` is `mongodb` or `memory` |
| `GET /api/admin/stats` (administrator) | `{ stats: { users, posts, subscribers } }` |

## Protections built in

- Zod validation and cleaning of every payload.
- Rate limiting: 10 write requests per minute per IP by default (`RATE_LIMIT_MAX`).
- Same-origin check on every write, 16 KB body limit and a strict content-type check.
- Honeypot field (`website`) on the newsletter form.
