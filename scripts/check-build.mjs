import { access, readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = path => readFile(new URL(path, root), "utf8");
const required = [
  "public/index.html", "public/styles.css", "public/page.css", "public/app.js",
  "public/page.js", "public/sitemap.xml", "public/robots.txt", "public/FAQs/index.html",
  "src/index.js", "wrangler.jsonc"
];
for (const path of required) await access(new URL(path, root));

const home = await read("public/index.html");
for (const marker of ['<link rel="canonical" href="https://vzarisarees.com/">','<meta name="robots" content="index,follow,max-image-preview:large">','application/ld+json','href="/styles.css"','src="/app.js"','id="enquiry"']) {
  if (!home.includes(marker)) throw new Error("Homepage is missing: " + marker);
}
for (const tag of ['name="description"','rel="canonical"','name="robots"','property="og:title"','property="og:description"','property="og:image"','name="twitter:card"']) {
  if (home.split(tag).length - 1 !== 1) throw new Error("Homepage must contain exactly one " + tag);
}
if (home.includes("\\n")) throw new Error("Homepage contains literal escaped newline sequences.");
const schema = home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!schema) throw new Error("Homepage JSON-LD is missing.");
JSON.parse(schema[1]);

const coreRoutes = [
  "sell-old-silk-sarees", "old-kanchipuram-saree-buyers", "old-zari-buyers",
  "damaged-sarees", "old-banarasi-saree-buyers", "mysore-silk-saree-buyers",
  "about-us", "contact-us", "faqs", "how-to-sell", "how-much-is-my-saree-worth",
  "pure-zari-guide", "blogs", "blogs/how-much-is-an-old-silk-saree-worth",
  "blogs/how-to-identify-pure-zari-in-old-silk-sarees",
  "blogs/how-to-sell-an-old-kanchipuram-saree"
];
for (const route of coreRoutes) {
  const page = await read("public/" + route + "/index.html");
  if (!page.includes('<link rel="canonical"') || !page.includes('property="og:image"') || !(page.includes("page-hero-image") || page.includes("blog-hero-image"))) {
    throw new Error("Missing canonical, social image or hero image: " + route);
  }
}
const contact = await read("public/contact-us/index.html");
if (!contact.includes("https://wa.me/918310390044") || !contact.includes("tel:+918310390044")) throw new Error("Contact page needs working WhatsApp and phone links.");

const sitemap = await read("public/sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>(https:\/\/vzarisarees\.com[^<]*)<\/loc>/g)].map(match => match[1]);
if (!urls.includes("https://vzarisarees.com/") || !urls.includes("https://vzarisarees.com/sell-old-silk-sarees/")) throw new Error("Sitemap is missing the homepage or primary service page.");
if (urls.some(url => /old-silk-saree-buyers-in-(?:bangalore|whitefield|marathahalli|koramangala|hsr-layout|jp-nagar|indiranagar|yelahanka|chickpet|mysore|chennai)\//i.test(url))) throw new Error("Retired locality pages must not appear in the sitemap.");
if (urls.length < coreRoutes.length + 1) throw new Error("Sitemap does not include the curated page set.");
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const route = pathname === "/" ? "index.html" : pathname.replace(/^\/+|\/+$/g, "") + "/index.html";
  await access(new URL("public/" + route, root));
}

const builder = await read("scripts/build-site.mjs");
if (builder.includes('["whitefield","Whitefield"]') || builder.includes('["marathahalli","Marathahalli"]')) throw new Error("Cloned locality page generation must be removed.");
const worker = await read("src/index.js");
if (!worker.includes("status: 301") || !worker.includes("Location") || !worker.includes("status: 410") || !worker.includes("X-Robots-Tag")) throw new Error("Legacy Bengaluru URLs must redirect and out-of-area URLs must return 410/noindex.");
const config = JSON.parse((await read("wrangler.jsonc")).replace(/\/\*[\s\S]*?\*\//g, "").replace(/,\s*([}\]])/g, "$1"));
if (config.main !== "src/index.js" || config.assets?.directory !== "./public") throw new Error("Cloudflare Worker assets configuration is incomplete.");
console.log("VZARI SEO build check passed: clean metadata, valid JSON-LD, curated sitemap and retired thin URLs.");
