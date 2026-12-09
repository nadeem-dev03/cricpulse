# WC Stats Pro OAuth proxy (Cloudflare Worker, free)

Lets Decap CMS (`/admin`) sign editors in with GitHub, without exposing any
secret to the browser.

## Setup (one time, ~10 minutes)

1. **Create a GitHub OAuth app** (repo owner does this, in GitHub Settings →
   Developer settings → OAuth Apps → New OAuth App):
   - Application name: `WC Stats Pro CMS`
   - Homepage URL: the site URL, e.g. `https://www.wcstatspro.com`
   - Authorization callback URL: `https://cricpulse-oauth-proxy.<your-subdomain>.workers.dev/callback`
   - Note the **Client ID**. Generate a **Client Secret** and copy it once.
2. **Deploy this Worker** (free tier):
   ```bash
   cd workers/oauth-proxy
   npx wrangler login
   npx wrangler secret put GITHUB_OAUTH_CLIENT_ID
   npx wrangler secret put GITHUB_OAUTH_CLIENT_SECRET
   npx wrangler deploy
   ```
   Note the deployed URL, e.g.
   `https://cricpulse-oauth-proxy.<your-subdomain>.workers.dev`
3. **Point Decap at it** — in `public/admin/config.yml`, set:
   ```yaml
   backend:
     auth_endpoint: https://cricpulse-oauth-proxy.<your-subdomain>.workers.dev/auth
   ```
   Then redeploy the site (any content push triggers a Cloudflare Pages
   rebuild, or redeploy from the Cloudflare dashboard).
4. **Test:** open `https://<site>/admin/`, click "Login with GitHub",
   authorize, and confirm the CMS loads the collections.

## How it stays secure

- The client secret exists only as a Worker secret. It is never in the repo,
  never in `config.yml`, and never sent to the browser.
- The access token is only posted back to the `/admin` window that opened the
  popup. It is not stored, logged or cached anywhere.
- A token only grants what the signed-in GitHub user can already do. Only the
  repo owner and collaborators can publish to the site.
- If the secret ever leaks, regenerate it in the GitHub OAuth app settings
  and update the Worker secret — no code change needed.

## Troubleshooting

- "Redirect URI mismatch" from GitHub → the callback URL in the OAuth app
  must match the deployed Worker URL exactly (`/callback` included).
- CMS login opens GitHub but returns to a blank page → check the Worker logs
  (`npx wrangler tail`) for the token-exchange error.
- The CMS shows "Failed to load entry" after login → the GitHub user has no
  access to the repo named in `config.yml` (`backend.repo`).
