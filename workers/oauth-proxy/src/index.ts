/**
 * WC Stats Pro OAuth proxy — lets Decap CMS sign editors in with GitHub.
 *
 * Flow:
 *   1. Decap CMS (/admin) opens <worker>/auth
 *   2. The worker redirects the browser to github.com/login/oauth/authorize
 *   3. GitHub redirects back to <worker>/callback?code=...
 *   4. The worker exchanges the code for an access token (server-side only)
 *   5. The worker returns a page that posts the token back to Decap via
 *      window.opener.postMessage and closes itself.
 *
 * SECURITY
 * - The GitHub OAuth client secret lives ONLY as a Worker secret
 *   (`wrangler secret put GITHUB_OAUTH_CLIENT_SECRET`). It is never in this
 *   file, never in the repo, and never sent to the browser.
 * - The access token is only ever posted to the window that opened the popup
 *   (the WC Stats Pro /admin page). It is not stored, logged or cached.
 * - The token grants whatever access the signed-in GitHub user has to the
 *   repo. Only the repo owner/collaborators can publish — a random visitor
 *   who completes the flow gets a token for THEIR OWN GitHub account, which
 *   has no access to the WC Stats Pro repo.
 * - Create the GitHub OAuth app under the repo owner's account (not a
 *   stranger's). Set its Authorization callback URL to
 *   https://<this-worker>/callback
 */

interface Env {
  GITHUB_OAUTH_CLIENT_ID: string;
  GITHUB_OAUTH_CLIENT_SECRET: string;
}

const GITHUB_AUTHORIZE = "https://github.com/login/oauth/authorize";
const GITHUB_ACCESS_TOKEN = "https://github.com/login/oauth/access_token";

function workerUrl(request: Request): string {
  const u = new URL(request.url);
  return `${u.protocol}//${u.host}`;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Step 1: send the editor to GitHub to authorize.
    if (url.pathname === "/auth") {
      const redirectUri = `${workerUrl(request)}/callback`;
      const authorize = new URL(GITHUB_AUTHORIZE);
      authorize.searchParams.set("client_id", env.GITHUB_OAUTH_CLIENT_ID);
      authorize.searchParams.set("redirect_uri", redirectUri);
      authorize.searchParams.set("scope", "repo");
      return Response.redirect(authorize.toString(), 302);
    }

    // Step 3–5: GitHub sent the user back with a code. Exchange it.
    if (url.pathname === "/callback") {
      const code = url.searchParams.get("code");
      if (!code) {
        return new Response("Missing authorization code.", { status: 400 });
      }

      const tokenRes = await fetch(GITHUB_ACCESS_TOKEN, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          client_id: env.GITHUB_OAUTH_CLIENT_ID,
          client_secret: env.GITHUB_OAUTH_CLIENT_SECRET,
          code,
        }),
      });

      const tokenJson = (await tokenRes.json()) as {
        access_token?: string;
        error?: string;
        error_description?: string;
      };

      if (!tokenRes.ok || !tokenJson.access_token) {
        return new Response(
          `GitHub token exchange failed: ${tokenJson.error ?? "unknown error"}`,
          { status: 502 }
        );
      }

      // Hand the token to Decap CMS in the opener window, then close.
      const payload = JSON.stringify({
        token: tokenJson.access_token,
        provider: "github",
      });
      const page = `<!doctype html><html><body><script>
        window.opener.postMessage('authorization:github:success:${payload.replace(/'/g, "\\'")}', '*');
        window.close();
      </script><p>Signed in. You can close this window.</p></body></html>`;
      return new Response(page, {
        headers: { "Content-Type": "text/html" },
      });
    }

    return new Response(
      "WC Stats Pro OAuth proxy. Use /auth to sign in via GitHub.",
      { status: 200 }
    );
  },
};
