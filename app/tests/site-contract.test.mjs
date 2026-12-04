import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("VZARI homepage uses the confirmed enquiry number and canonical URL", () => {
  const home = read("../src/routes/index.tsx");
  assert.match(home, /WHATSAPP_NUMBER\s*=\s*"918310390044"/);
  assert.match(home, /https:\/\/vzarisarees\.com\//);
  assert.match(home, /id="enquire"/);
});

test("journal article routes are included in the sitemap", () => {
  const blog = read("../src/lib/blog-content.ts");
  const sitemap = read("../src/routes/sitemap[.]xml.ts");
  assert.match(blog, /slug:/);
  assert.match(sitemap, /articles\.map/);
  assert.match(sitemap, /\/blog\//);
});

test("Node adapter and SSR entry are configured for production", () => {
  const adapter = read("../hostinger-server.mjs");
  const server = read("../src/server.ts");
  assert.match(adapter, /dist\/server\/server\.js/);
  assert.match(adapter, /process\.env\.PORT/);
  assert.match(server, /applySecurityHeaders/);
});
