# VZARI

A multi-page, responsive saree evaluation website for VZARI, built with semantic HTML, custom CSS, vanilla JavaScript and Cloudflare Workers Static Assets.

## Pages generated

The build generates 28 canonical pages:
- Homepage and six saree/service pages
- Nine Bengaluru locality pages
- Two legacy out-of-area location pages with clear Bengaluru-only service notices
- About, contact, FAQs and how-to-sell
- Saree valuation and zari guides
- Journal index and three educational articles
- Legacy uppercase `/FAQs/` alias retained outside the canonical sitemap

Each generated page has its own title, description, canonical URL, Open Graph image, textile photography, internal navigation and enquiry CTA. The site also generates `sitemap.xml` and `robots.txt`.

## Stack
- Semantic HTML, responsive CSS and vanilla JavaScript
- Static page generator in `scripts/build-site.mjs`
- Build validation in `scripts/check-build.mjs`
- Cloudflare Worker serving static assets
- Textile images served from the Unsplash image CDN
- WhatsApp enquiry handoff to +91 83103 90044

## Local development
```bash
npm install
npm run build
npm run dev
```

## Cloudflare deployment
- Root directory: `/`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Build output directory: leave blank; Worker Static Assets serves `public/`

Authenticate Wrangler with your Cloudflare account before deployment:
```bash
npx wrangler login
npm run deploy
```

## Enquiry and privacy
The form validates required details and opens WhatsApp with a pre-filled message. Visitors review and send the message themselves; this website does not submit the form to a VZARI server or store enquiry data in a website database. Visitors can attach saree photographs directly in WhatsApp.

## Service area and accuracy
Current in-person service coverage is Bengaluru, Karnataka. Locality availability must be confirmed before a visit or collection. An enquiry or photograph does not guarantee a valuation, offer or purchase. Avoid publishing unverified promises about instant payment, free visits, customer counts or guaranteed prices.
