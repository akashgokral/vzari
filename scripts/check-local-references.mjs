import { readdir, readFile, access } from "node:fs/promises";
import { join, extname } from "node:path";

const publicDir = new URL("../public/", import.meta.url);
const htmlFiles = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile() && entry.name.endsWith(".html")) htmlFiles.push(full);
  }
}
await walk(publicDir.pathname);

const failures = [];
let checked = 0;
for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const refs = [...html.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/gi)];
  for (const match of refs) {
    const raw = match[1].trim();
    if (!raw || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(raw)) continue;
    let pathname;
    try { pathname = decodeURIComponent(new URL(raw, "https://local.test/").pathname); }
    catch { failures.push({ file, ref: raw, reason: "invalid URL reference" }); continue; }
    if (!pathname.startsWith("/")) continue;
    let target = join(publicDir.pathname, pathname.replace(/^\/+/, ""));
    if (pathname.endsWith("/") || !extname(pathname)) target = join(target, "index.html");
    checked++;
    try { await access(target); }
    catch { failures.push({ file: file.replace(publicDir.pathname, ""), ref: raw, target: target.replace(publicDir.pathname, ""), reason: "missing local target" }); }
  }
}
for (const failure of failures) console.error("FAIL", JSON.stringify(failure));
console.log(`Local HTML references: ${checked - failures.length}/${checked} resolved across ${htmlFiles.length} pages.`);
if (failures.length) process.exitCode = 1;
