// Generates a SPA index.html in dist/client/ so the build can be served
// statically by Vercel (or any static host). The TanStack Start client
// entry hydrates `document`, so we ship a near-empty document with the
// expected meta + the bundled entry script & stylesheets.
import { promises as fs } from "node:fs";
import path from "node:path";

const CLIENT_DIR = path.resolve("dist/client");
const ASSETS_DIR = path.join(CLIENT_DIR, "assets");

const files = await fs.readdir(ASSETS_DIR);

// Find the entry JS chunk — the one that calls hydrateRoot.
let entryJs = null;
for (const f of files) {
  if (!f.endsWith(".js")) continue;
  const buf = await fs.readFile(path.join(ASSETS_DIR, f), "utf8");
  if (buf.includes("hydrateRoot(document")) {
    entryJs = f;
    break;
  }
}
if (!entryJs) throw new Error("Could not locate client entry chunk in dist/client/assets");

// Pick stylesheets shipped at top-level assets dir.
const cssFiles = files.filter((f) => f.endsWith(".css"));

const links = cssFiles
  .map((f) => `    <link rel="stylesheet" href="/assets/${f}" />`)
  .join("\n");

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>SunPOS — Pay any service in USDC on Solana</title>
    <meta name="description" content="Cross-chain payments to Solana via LI.FI. Pay merchants in USDC from any EVM or Solana wallet." />
    <meta property="og:title" content="SunPOS — Cross-chain payments to Solana" />
    <meta property="og:description" content="Pay any merchant in USDC on Solana from any chain, powered by LI.FI." />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary" />
${links}
    <script type="module" crossorigin src="/assets/${entryJs}"></script>
  </head>
  <body></body>
</html>
`;

await fs.writeFile(path.join(CLIENT_DIR, "index.html"), html);
console.log(`[vercel-build] Wrote dist/client/index.html (entry: ${entryJs})`);
