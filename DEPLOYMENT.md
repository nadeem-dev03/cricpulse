# WC Stats Pro — Deployment Guide (Cloudflare Pages, free)

No purchase is made by the agent. The domain is bought by the site owner;
everything else below is free.

## 1. Buy the domain (owner)

- `cricpulse.com` is taken. The live domain is `wcstatspro.com`, bought
  9 Dec 2026 and connected on Vercel. (`cricpulsenews.com` was the earlier
  preferred domain but was never purchased.)
- Buy it at Spaceship (or any registrar). ~$10–15/year. Keep auto-renew on.
- Do not buy any add-ons (hosting, email, privacy upsells are optional).

## 2. Create the GitHub repo (owner)

1. On GitHub (account `nadeem-dev03`), create a **public** repo named
   `cricpulse`. (Decap's free GitHub backend needs a repo the OAuth app can
   reach; private also works if the signed-in user has access.)
2. Upload this project into it (or push from local git):
   ```bash
   cd cricpulse
   git init && git add . && git commit -m "WC Stats Pro launch"
   git branch -M main
   git remote add origin https://github.com/nadeem-dev03/cricpulse.git
   git push -u origin main
   ```
3. In `public/admin/config.yml`, confirm `backend.repo` is
   `nadeem-dev03/cricpulse` and `branch` is `main`. (It is already set to
   this; change it only if the repo name differs.)

## 3. Deploy on Cloudflare Pages (free)

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
2. Select the `cricpulse` repo.
3. Framework preset: **Next.js (Static HTML Export)** — or set manually:
   - Build command: `npm run build`
   - Build output directory: `out`
   - Root directory: `/` (or `cricpulse` if the repo has the project in a
     subfolder — adjust to match the actual layout)
   - Environment variables: none needed.
4. Deploy. The site goes live at `https://cricpulse.pages.dev`.
5. Every push to `main` redeploys automatically.

## 4. Connect the custom domain

1. In the Pages project → Custom domains → Set up a custom domain →
   enter the domain (e.g. `www.wcstatspro.com`).
2. Cloudflare gives DNS records. If the domain is at Spaceship, add them
   there (Cloudflare's setup page shows the exact records). Prefer adding
   the domain to Cloudflare DNS (free) so SSL and records are automatic.
3. Wait for DNS + SSL (usually minutes, up to a few hours). Check
   `https://www.<domain>/` loads.
4. Update the site URL in **two** places and redeploy:
   - `src/lib/site.ts` → `url: "https://www.<domain>"`
   - `public/admin/config.yml` → `site_url` and `display_url`

## 5. Set up the CMS login (Decap + GitHub OAuth proxy)

Follow [workers/oauth-proxy/README.md](workers/oauth-proxy/README.md):
GitHub OAuth app → deploy the Worker with its two secrets → set
`auth_endpoint` in `public/admin/config.yml` → redeploy → test `/admin/`.

## 6. Google Search Console

1. Search Console → Add property → **Domain** → enter the domain.
2. Verify by DNS TXT record (add it at the registrar/Cloudflare DNS).
3. Sitemaps → submit `https://www.<domain>/sitemap.xml`.
4. Request indexing for the homepage and the first articles (URL
   Inspection → Request indexing).
5. Check `https://www.<domain>/robots.txt` loads and allows crawling.

## 7. AdSense readiness (after launch)

- Keep publishing original articles (aim for 25–30+ at launch, then regular
  new stories). The site already has About, Contact, Privacy Policy,
  Disclaimer and Editorial Policy pages.
- Let the site live a few weeks with real traffic before applying.
- Apply at google.com/adsense. **Approval is Google's decision — the site
  is built to be eligible, not guaranteed.**
- Never click your own ads, and never publish copied content — either can
  end an AdSense account.

## 8. Ongoing publishing

- Write in `/admin` (Decap) or by adding Markdown files and pushing.
- New articles appear after the automatic Pages rebuild (~1–2 minutes).
- Check the build status in Cloudflare Pages → Deployments if a new article
  does not appear.
- Keep the sitemap fresh: it is generated at build time from `content/`, so
  no manual step is needed.
