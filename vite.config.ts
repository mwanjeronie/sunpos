import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { resolve } from "path";

const empty = resolve(__dirname, "src/lib/empty.ts");

export default defineConfig({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  resolve: {
    alias: [
      // jayson is Node-only (used by @solana/web3.js for HTTP RPC fallback);
      // browser uses fetch, so a no-op stub is safe.
      { find: /^jayson(\/.*)?$/, replacement: empty },
    ],
  },
  define: {
    global: "globalThis",
  },
  optimizeDeps: {
    esbuildOptions: {
      define: { global: "globalThis" },
    },
  },
});
