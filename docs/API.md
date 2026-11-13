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

