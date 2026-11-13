# MongoDB Setup

Minimo uses **MongoDB through Mongoose** when `MONGODB_URI` is set. Without it, the site runs in demo mode with an
in-memory database: perfect for a first look, but accounts, likes and comments disappear when the server restarts
(and on Vercel they would disappear constantly). MongoDB Atlas has a free tier that is more than enough.

## 1. Create the database

1. Create a free account and cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. **Database Access:** create a database user (username and password).
3. **Network Access:** allow access from anywhere (`0.0.0.0/0`). Vercel uses changing IP addresses.
4. **Connect → Drivers:** copy the connection string, for example
   `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/`.
   Replace `<password>` with your real password (URL-encode special characters such as `@` or `#`).

## 2. Connect the project

Add to `.env.local` (and to Vercel's **Environment Variables**):

```bash
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/
MONGODB_DB=minimo
JWT_SECRET=<run npm run keygen>
ADMIN_EMAIL=you@example.com
ADMIN_PASSWORD=choose-a-strong-password-1
```

Then create the administrator and publish the launch issue:

```bash
npm run seed
```

Restart `npm run dev` and open [http://localhost:3000/api/health](http://localhost:3000/api/health): it should say
`"storage": "mongodb"`.

## Collections

| Collection | Purpose | Indexes |
| ---------- | ------- | ------- |
| `users` | accounts | `email` (unique) |
| `posts` | articles | `slug` (unique), `publishedAt`, `category + publishedAt` |
| `comments` | comments | `slug` |
| `reactions` | likes and bookmarks | `kind + slug + userId` (unique: one like per person) |
| `subscribers` | Sunday letter | `email` (unique) |

Mongoose creates the indexes automatically the first time the app connects. The launch issue is inserted by
`npm run seed`, and also automatically the first time the `posts` collection is found empty.

## Troubleshooting

| Problem | Fix |
| ------- | --- |
| `bad auth` | Wrong username or password in the URI |
| Connection timeout | Add `0.0.0.0/0` under Network Access |
| `/api/health` still says `memory` | `MONGODB_URI` is empty, or the dev server was not restarted |
| Pages work but accounts fail | Check the Vercel logs: the database may be unreachable (reading falls back to built-in articles) |
