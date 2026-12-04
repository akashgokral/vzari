import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const appDir = fileURLToPath(new URL("..", import.meta.url));
const port = 4179;
const base = `http://127.0.0.1:${port}`;
const child = spawn(process.execPath, ["hostinger-server.mjs"], {
  cwd: appDir,
  env: { ...process.env, PORT: String(port), HOST: "127.0.0.1" },
  stdio: ["ignore", "pipe", "pipe"],
});

let output = "";
child.stdout.on("data", (chunk) => { output += chunk.toString(); });
child.stderr.on("data", (chunk) => { output += chunk.toString(); });

async function waitForServer() {
  const deadline = Date.now() + 20000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error(`Server exited early.\n${output}`);
    try {
      const response = await fetch(base, { signal: AbortSignal.timeout(1000) });
      if (response.status === 200) return;
    } catch {}
    await delay(250);
  }
  throw new Error(`Server did not become ready.\n${output}`);
}

async function assertStatus(path, expected) {
  const response = await fetch(base + path);
  if (response.status !== expected) {
    throw new Error(`${path}: expected HTTP ${expected}, got ${response.status}.\n${output}`);
  }
  return response;
}

try {
  await waitForServer();

  const home = await assertStatus("/", 200);
  const html = await home.text();
  if (!html.includes("VZARI") || !html.includes("Sell Old Silk")) {
    throw new Error("Homepage SSR content is missing.");
  }
  for (const header of ["content-security-policy", "x-content-type-options", "referrer-policy"]) {
    if (!home.headers.has(header)) throw new Error(`Missing security header: ${header}`);
  }

  const stylesheet = html.match(/href="([^"]+\.css(?:\?[^"]*)?)"/);
  if (!stylesheet) throw new Error("SSR HTML did not include a stylesheet URL.");
  const css = await assertStatus(stylesheet[1], 200);
  if (!(await css.text()).includes("vzari")) throw new Error("Stylesheet response does not look like VZARI CSS.");

  const og = await assertStatus("/og-vzari.svg", 200);
  if (!(await og.text()).includes("<svg")) throw new Error("Open Graph image is not being served.");

  const robots = await assertStatus("/robots.txt", 200);
  if (!(await robots.text()).includes("/sitemap.xml")) throw new Error("robots.txt does not reference the sitemap.");

  const sitemap = await assertStatus("/sitemap.xml", 200);
  const sitemapXml = await sitemap.text();
  const articlePath = sitemapXml.match(/<loc>https:\/\/vzarisarees\.com(\/blog\/[^<]+)<\/loc>/)?.[1];
  if (!articlePath) throw new Error("Sitemap does not contain a journal article URL.");
  const article = await assertStatus(articlePath, 200);
  if (!(await article.text()).includes("VZARI")) throw new Error("Journal article SSR content is missing.");

  await assertStatus("/this-route-should-not-exist", 404);
  console.log("Production smoke test passed: SSR pages, assets, SEO routes, headers, and 404.");
} finally {
  child.kill("SIGTERM");
  await delay(300);
  if (child.exitCode === null) child.kill("SIGKILL");
}
