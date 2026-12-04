import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Hostinger runs this app as a standard Node.js server. Keep the SSR bundle
// on Node's default conditions; do not target the Cloudflare Workers runtime.
export default defineConfig(({ command }) => ({
  server: {
    watch: { usePolling: true, interval: 150 },
  },
  resolve: {
    tsconfigPaths: true,
  },
  ssr: {
    // Bundle server dependencies so the deployed entry does not depend on
    // Vite's development-time module resolution.
    noExternal: command === "build" ? true : undefined,
  },
  plugins: [
    // TanStack Start must run before React's plugin.
    tanstackStart({
      server: { entry: "server" },
    }),
    react(),
    tailwindcss(),
  ],
}));
