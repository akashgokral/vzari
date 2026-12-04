# VZARI — deployment guide

The redesigned VZARI application is in `app/` and is a **Node.js SSR app**. The root-level `public/`, `src/index.js`, and `wrangler.jsonc` belong to the older Cloudflare static Worker deployment.

## Important: choose the correct Hostinger flow

Hostinger has two different Git screens:

### A. Legacy Git deployment (Advanced → Git)

This screen says **“Deploy from GitHub”**, displays **“Deploys to root directory: public_html”**, and its Change dialog says **“Add subfolder”**.

That setting is the destination folder on the hosting account; it does **not** select a source folder inside the repository and does **not** run a Node.js build or SSR server.

- Do not enter `app` in its “Add subfolder” field to try to select the app source.
- Do not deploy this SSR repository through that screen to the live `public_html`.
- A successful file copy from this screen does not mean the Node app is running.

### B. Hostinger Node.js Web App

Use the separate **Node.js Web App / Create site → Web App** flow, if included in the hosting plan. In that flow, connect the repository and configure the application root/source directory as `app`.

- Repository: `kpuneet1004-netizen/vzari`
- Branch: `hostinger-node-deploy` until the temporary-domain runtime test passes
- App root: `app`
- Node.js: `22`
- Package manager: `npm`
- Install: `npm install`
- Build: `npm run build`
- Start: `npm start`
- Entry: `hostinger-server.mjs`
- Port: use Hostinger's supplied `PORT` environment variable

The app is SSR; `dist` is not a complete static-only website. The Node server must run and serve the SSR routes and built client assets.

If your hosting plan only offers the legacy Git screen and no Node.js Web App, stop before deploying. Use Cloudflare Workers (the original project deployment target) or a Hostinger-compatible static export rather than copying the SSR source into `public_html`.

## Build verification

GitHub Actions runs:

1. `npm test` — source contract tests
2. `npm run build` — route generation, typecheck and production build
3. `npm run smoke` — starts the production Node server and checks homepage, CSS/OG assets, robots, sitemap, a journal article, security headers and 404 behavior

The `vzari-hostinger-upload` artifact is a Node app package, **not a static `public_html` upload**. It excludes `node_modules`; the Node app host must install dependencies.

## Go-live checklist

1. Deploy to a temporary Hostinger Node.js Web App domain first.
2. Confirm all three GitHub Actions checks pass for the exact commit deployed.
3. Verify homepage, journal index and article URLs, CSS/images, canonical metadata, robots and sitemap.
4. Test the enquiry form and confirm WhatsApp opens `+91 83103 90044`.
5. Check runtime logs, direct article refresh, mobile navigation and HTTPS.
6. Only after those checks, connect or switch `vzarisarees.com`.

Do not change production DNS or nameservers as part of a code deployment.
