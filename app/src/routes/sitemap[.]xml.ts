import { createFileRoute } from "@tanstack/react-router";
import { articles } from "../lib/blog-content";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = "https://vzarisarees.com";
        const urls = [
          { path: "/", priority: "1.0", changefreq: "weekly" },
          { path: "/blog/", priority: "0.8", changefreq: "weekly" },
          ...articles.map((article) => ({ path: "/blog/" + article.slug + "/", priority: "0.7", changefreq: "monthly" })),
        ];
        const entries = urls.map(({ path, priority, changefreq }) => [
          "  <url>",
          `    <loc>${origin}${path}</loc>`,
          `    <changefreq>${changefreq}</changefreq>`,
          `    <priority>${priority}</priority>`,
          "  </url>",
        ].join("\n"));
        const xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, "</urlset>"].join("\n");
        return new Response(xml, {
          headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
