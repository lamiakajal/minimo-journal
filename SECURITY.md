# Security Policy

## Supported versions

Only the latest version on the `main` branch receives security fixes.

## Reporting a vulnerability

Please **do not** open a public issue for security problems.
Report them privately through GitHub: **Security → Report a vulnerability** in this repository.

Include what you found, the steps to reproduce it and, if possible, a suggested fix.
You can expect a first answer within a few days.

## Built-in protections

- Passwords are hashed with scrypt and a random salt; the hash is never sent to the browser.
- Login tokens are HS256 JWTs in an httpOnly, SameSite=Lax (Secure in production) cookie. Only HS256 is accepted.
- Every request body is validated with Zod and limited to 16 KB.
- Rate limiting on sign-in, sign-up, reactions, comments and the newsletter.
- Same-origin checks on every write, a honeypot on the newsletter form, and security response headers.
- Login errors never reveal whether an email address has an account.

Details: [docs/AUTH.md](docs/AUTH.md).
