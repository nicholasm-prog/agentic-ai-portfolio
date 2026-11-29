# 06 — Deploy the Website (Vercel)

## First deploy
1. Push `site/` to its own public GitHub repo, e.g. `portfolio`:
   ```bash
   cd site
   ```
   ```bash
   gh repo create portfolio --public --source=. --push
   ```
2. Go to https://vercel.com → **Add New → Project** → import the `portfolio` repo.
3. Vercel detects Astro automatically. Keep the defaults (build: `npm run build`, output: `dist`).
4. Click **Deploy**. You get a URL like `portfolio-<you>.vercel.app`.

From now on, **every push to `main` redeploys**, and every pull request gets a preview link.

## Custom domain (optional)
1. Buy a domain (Vercel, Cloudflare or Namecheap).
2. Vercel project → **Settings → Domains** → add `yourname.dev`.
3. Add the DNS records Vercel shows you, at your registrar.
4. HTTPS is automatic.

## Analytics
Vercel project → **Analytics** → Enable. Then:
```bash
npx astro add @vercel/analytics
```
(Or add the `<Analytics />` component in `Base.astro`.)

## Alternative: GitHub Pages
Free, but with no preview links. Use the official Astro GitHub Pages action: https://docs.astro.build/en/guides/deploy/github/

## After going live
- [ ] Add the URL to your GitHub bio, the profile README and each repo's "Website" field
- [ ] Share it on LinkedIn with a short post per project
- [ ] Check the page preview with https://www.opengraph.xyz and add an `og:image`
