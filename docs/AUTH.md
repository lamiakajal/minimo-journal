# Authentication

## Overview

1. `POST /api/auth/register` or `/login` validates the input with Zod.
2. The password is checked (or hashed) with **scrypt**.
3. The server signs a **JWT** and sends it in an **httpOnly cookie** named `minimo_session`.
4. Every protected route reads the cookie, verifies the token and loads the user again from the database.

## Passwords (`src/lib/password.ts`)

- scrypt with a random 16-byte salt, 64-byte key, stored as `scrypt$<salt>$<hash>`.
- Verification uses `timingSafeEqual` and never throws on malformed hashes.
- Login always performs one hash verification, even for unknown emails, so response time does not reveal which
  addresses have accounts. The error message is the same for "no such user" and "wrong password".

## Tokens (`src/lib/jwt.ts`)

- HS256 only. The algorithm is fixed in code and the token header is never trusted, so `alg: none` and algorithm
  swaps are rejected.
- Claims: `sub` (user id), `name`, `role`, `iat`, `exp`. Tokens last `SESSION_DAYS` days (default 7).
- The signature is compared in constant time. Malformed, expired, forged or oddly-shaped tokens return `null`.
- The secret is `JWT_SECRET` (at least 32 characters). Production refuses to start without one; development uses a
  random secret that changes when the server restarts.

> The JWT code is about 70 lines and fully covered by `tests/jwt.test.ts`. If you prefer a library, `jose` is a drop-in
> replacement: swap `signToken` and `verifyToken` in that one file.

## The cookie (`src/lib/cookies.ts`)

`HttpOnly` (JavaScript cannot read it), `SameSite=Lax`, `Path=/`, `Secure` in production and a matching `Max-Age`.
Together with the same-origin check on every write, this protects against CSRF.

## Roles

| Role | Can do |
| ---- | ------ |
| reader | like, save, comment, delete own comments |
| admin | everything a reader can, publish and delete articles, delete any comment, read stats |

Public sign-up only creates readers. The administrator is created by `npm run seed` from `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

## Publishing an article

```bash
# 1. sign in as the administrator and keep the cookie
curl -c cookies.txt -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","password":"your-password"}'

# 2. publish
curl -b cookies.txt -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "slug": "my-first-story",
    "title": "My first story",
    "excerpt": "A short summary shown on cards and in search results.",
    "category": "lifestyle",
    "cover": { "src": "/photos/box-2.jpg", "alt": "A cup of coffee", "width": 420, "height": 280 },
    "authorId": "lamia",
    "publishedAt": "2026-11-09",
    "tags": ["mornings"],
    "body": [{ "type": "p", "text": "The first paragraph." }]
  }'
```

On Windows PowerShell use `curl.exe` instead of `curl`.
