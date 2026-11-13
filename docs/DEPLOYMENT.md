# Deployment

## Vercel (recommended)

1. Push the repository to GitHub.
2. In [Vercel](https://vercel.com) choose **Add New → Project** and import it (preset: Next.js).
3. Add the environment variables:
   - `MONGODB_URI`, `MONGODB_DB` (see [MONGODB.md](MONGODB.md))
   - `JWT_SECRET` (run `npm run keygen`; never reuse your local secret)
   - `NEXT_PUBLIC_SITE_URL` (for example `https://minimo.lamiakajal.com`)
   - optionally `GOOGLE_SITE_VERIFICATION`
4. Click **Deploy**. Every push to `main` redeploys automatically.
5. Run `npm run seed` once from your computer (with the production `MONGODB_URI` in `.env.local`) to create the
   administrator. The launch issue is inserted automatically on first start as well.
6. **Settings → Domains:** add your domain (a subdomain such as `minimo.lamiakajal.com` works well) and follow the DNS steps.

`NEXT_PUBLIC_*` values are baked in at build time: redeploy after changing them.

## Own server or Docker

```bash
npm ci
npm run build
npm start
```

Set the same environment variables.

## Fonts and privacy

The typefaces (Playfair Display, Source Serif 4, Ubuntu) load from Google Fonts in the visitor's browser, which keeps
builds independent of the network. To self-host them, download the font files, place them in `public/fonts`, declare
them with `@font-face` in `globals.css` and remove the `<link>` tags from `layout.tsx`.

## Release checklist

- [ ] `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` pass
- [ ] Sample letters, contributors and photographs replaced with your own
- [ ] Production `JWT_SECRET` set and different from the local one
- [ ] MongoDB Atlas connected and `/api/health` reports `mongodb`
- [ ] Administrator created with `npm run seed`
- [ ] Domain connected and `NEXT_PUBLIC_SITE_URL` updated
- [ ] Sitemap submitted in Google Search Console
