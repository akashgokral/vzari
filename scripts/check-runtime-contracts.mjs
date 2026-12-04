import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");
const [worker, home, app, page, builder] = await Promise.all([
  read("src/index.js"),
  read("public/index.html"),
  read("public/app.js"),
  read("public/page.js"),
  read("scripts/build-site.mjs")
]);

const checks = [
  ["Worker emits HSTS", worker.includes('headers.set("Strict-Transport-Security", "max-age=31536000")')],
  ["Worker emits nosniff", worker.includes('headers.set("X-Content-Type-Options", "nosniff")')],
  ["Worker denies framing", worker.includes('headers.set("X-Frame-Options", "DENY")') && worker.includes("frame-ancestors 'none'")],
  ["Worker disables embedded objects", worker.includes("object-src 'none'")],
  ["Worker sets a restrictive referrer policy", worker.includes('Referrer-Policy", "strict-origin-when-cross-origin')],
  ["Worker restricts browser permissions", worker.includes("Permissions-Policy") && worker.includes("camera=(), microphone=(), geolocation=()")],
  ["Homepage has no enquiry form", !/<form\\b|<input\\b|<textarea\\b|<select\\b/i.test(home)],
  ["Homepage has a direct WhatsApp enquiry link", home.includes("Continue on WhatsApp") && home.includes("https://wa.me/918310390044")],
  ["Homepage WhatsApp link isolates opener", home.includes('rel="noopener noreferrer"')],
  ["Inner pages have no form submission handler", !page.includes("data-whatsapp-form") && !page.includes("form.reportValidity()")],
  ["Generated contact page links directly to WhatsApp", builder.includes("https://wa.me/918310390044")],
  ["Both scripts respect reduced-motion preferences", app.includes("prefers-reduced-motion: reduce") && page.includes("prefers-reduced-motion: reduce")]
]

const failed = checks.filter(([, passed]) => !passed);
for (const [name, passed] of checks) console.log((passed ? "PASS " : "FAIL ") + name);
console.log(`Runtime contract checks: ${checks.length - failed.length}/${checks.length} passed.`);
if (failed.length) process.exitCode = 1;
