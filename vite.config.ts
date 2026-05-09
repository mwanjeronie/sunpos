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
      { find: /^jayson(\/.*)?$/, replacement: empty },
      { find: /^rpc-websockets(\/.*)?$/, replacement: empty },
    ],
  },
  define: {
    global: "globalThis",
  },
});
