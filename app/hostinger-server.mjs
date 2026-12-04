import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { Readable } from "node:stream";
import { dirname, extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import serverModule from "./dist/server/server.js";

const handler = serverModule?.default ?? serverModule;
if (typeof handler?.fetch !== "function") {
  throw new TypeError("The VZARI server build must export a default fetch handler.");
}

const clientRoot = resolve(dirname(fileURLToPath(import.meta.url)), "dist/client");
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".map": "application/json; charset=utf-8",
};

function addSecurityHeaders(headers) {
  headers.set("content-security-policy", [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: https:",
    "connect-src 'self' https:",
    "form-action 'self' https://wa.me",
    "frame-src 'none'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; "));
  headers.set("x-content-type-options", "nosniff");
  headers.set("referrer-policy", "strict-origin-when-cross-origin");
  headers.set("x-frame-options", "DENY");
  headers.set("permissions-policy", "camera=(), microphone=(), geolocation=()");
  headers.set("strict-transport-security", "max-age=31536000; includeSubDomains");
  headers.set("x-permitted-cross-domain-policies", "none");
}

async function findStaticFile(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return { badRequest: true };
  }
  const relativePath = decoded.replace(/^\/+/, "");
  if (!relativePath || relativePath.includes("\\0")) return null;
  const filePath = resolve(clientRoot, relativePath);
  if (filePath !== clientRoot && !filePath.startsWith(clientRoot + sep)) return null;
  try {
    const info = await stat(filePath);
    if (!info.isFile()) return null;
    return { filePath, size: info.size };
  } catch {
    return null;
  }
}

const server = createServer(async (incoming, outgoing) => {
  try {
    const host = incoming.headers.host || "localhost";
    const forwardedProto = incoming.headers["x-forwarded-proto"];
    const protocol = Array.isArray(forwardedProto)
      ? forwardedProto[0]
      : forwardedProto || "http";
    const url = new URL(incoming.url || "/", protocol + "://" + host);
    const method = (incoming.method || "GET").toUpperCase();

    if (method === "GET" || method === "HEAD") {
      const staticFile = await findStaticFile(url.pathname);
      if (staticFile?.badRequest) {
        outgoing.statusCode = 400;
        outgoing.end("Bad Request");
        return;
      }
      if (staticFile) {
        const headers = new Headers();
        headers.set("content-type", mimeTypes[extname(staticFile.filePath).toLowerCase()] || "application/octet-stream");
        headers.set("content-length", String(staticFile.size));
        headers.set("cache-control", url.pathname.startsWith("/assets/")
          ? "public, max-age=31536000, immutable"
          : "public, max-age=3600");
        addSecurityHeaders(headers);
        outgoing.writeHead(200, Object.fromEntries(headers.entries()));
        if (method === "HEAD") {
          outgoing.end();
        } else {
          createReadStream(staticFile.filePath).pipe(outgoing);
        }
        return;
      }
    }

    const headers = new Headers();
    for (const [name, value] of Object.entries(incoming.headers)) {
      if (Array.isArray(value)) headers.set(name, value.join(", "));
      else if (value !== undefined) headers.set(name, value);
    }

    const init = { method, headers };
    if (method !== "GET" && method !== "HEAD") {
      init.body = Readable.toWeb(incoming);
      init.duplex = "half";
    }

    const request = new Request(url, init);
    const response = await handler.fetch(request, {}, {});
    outgoing.statusCode = response.status;
    response.headers.forEach((value, name) => outgoing.setHeader(name, value));

    if (!response.body || method === "HEAD") {
      outgoing.end();
      return;
    }

    Readable.fromWeb(response.body).pipe(outgoing);
  } catch (error) {
    console.error("VZARI request failed:", error);
    if (!outgoing.headersSent) {
      outgoing.statusCode = 500;
      outgoing.setHeader("content-type", "text/plain; charset=utf-8");
    }
    outgoing.end("Internal Server Error");
  }
});

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "0.0.0.0";
server.listen(port, host, () => {
  console.log("VZARI listening on " + host + ":" + port);
});
