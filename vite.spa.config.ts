import { defineConfig } from "vite";
import path from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// SPA build used by Vercel. Bypasses TanStack Start's SSR/Cloudflare Worker
// pipeline and produces a plain client-side bundle in dist/client.
export default defineConfig({
  plugins: [tsconfigPaths(), tailwindcss(), react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
  build: {
    outDir: path.resolve(__dirname, "dist/client"),
    emptyOutDir: true,
    target: "es2022",
    rollupOptions: {
      input: path.resolve(__dirname, "spa/index.html"),
    },
  },
});
