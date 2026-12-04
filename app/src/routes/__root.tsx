import {
  Outlet,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import type { ReactNode } from "react";
import appCss from "../styles.css?url";
import appMetaJson from "../app-meta.json";

type AppMeta = {
  og_title?: string | null;
  og_description?: string | null;
  og_image_url?: string | null;
  favicon_url?: string | null;
};

function buildHead(meta: AppMeta) {
  const title = meta.og_title ?? "VZARI Sarees | A considered next chapter";
  const description = meta.og_description ?? "A thoughtful saree exchange in Bengaluru.";
  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title },
      { name: "description", content: description },
      { name: "author", content: "VZARI Sarees" },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:site_name", content: "VZARI Sarees" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: meta.og_image_url ?? "https://vzarisarees.com/og-vzari.svg" },
      ...(meta.og_image_url ? [{ property: "og:image", content: meta.og_image_url }] : []),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      ...(meta.favicon_url ? [{ rel: "icon", href: meta.favicon_url }] : []),
    ],
  };
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => buildHead(appMetaJson as AppMeta),
  shellComponent: RootShell,
  component: () => <Outlet />,
  notFoundComponent: () => (
    <main className="vzari-site" style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24 }}>
      <div><p className="eyebrow">VZARI SAREES</p><h1 style={{ fontFamily: "var(--vz-serif)", fontSize: 64, fontWeight: 400 }}>This page is not here.</h1><a className="button button-dark" href="/">Return home ↗</a></div>
    </main>
  ),
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" style={{ colorScheme: "light" }}>
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}
