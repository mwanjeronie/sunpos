# SunPOS

**Cross-chain checkout for merchants who want USDC on Solana.** Customers pay with tokens from EVM chains or Solana; [LI.FI](https://li.fi) finds the route and the recipient always receives **native USDC** on Solana.

## Problem

Freelancers and small merchants often want one stable settlement asset (USDC on Solana) while customers hold fragmented balances across Ethereum, L2s, BSC, and Solana. Custodial processors add trust and compliance overhead.

## Solution

SunPOS is a **non-custodial** web app with two flows:

1. **Pay (`/`)** — Enter a Solana recipient, USDC amount, and pick what you pay with (e.g. USDC on Arbitrum, ETH on Ethereum, SOL on Solana). The app requests a LI.FI quote and executes the route in the user’s wallet.
2. **Receive (`/receive`)** — Merchants set their Solana address, amount, and optional label; the app generates a **shareable URL and QR code** that opens the Pay page with query params `to`, `amount`, and `label`.

## Tech stack

- **React 19** + **TypeScript** + **Vite 7**
- **Tailwind CSS 4** + **shadcn/ui** (Radix)
- **LI.FI SDK** — quotes and `executeRoute`
- **wagmi** + **viem** — EVM wallets (injected connector)
- **Solana wallet adapter** — Phantom, Solflare
- **TanStack Query** — used with wagmi

## LI.FI integration

[`src/lib/lifi.ts`](src/lib/lifi.ts) calls `createConfig` with EVM and Solana providers. [`src/pages/PayPage.tsx`](src/pages/PayPage.tsx) uses `getQuote` with `fromChain` / `fromToken` / `fromAmount` and a fixed Solana destination token: **USDC** mint `EPjFWdd5AufqSSqeM2qN1xzybapC8GD4wEGGkZwyTDt1v`. After the user approves the quote, `convertQuoteToRoute` + `executeRoute` runs the multi-step bridge/swap with progress surfaced in the UI.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build   # production build to dist/
npm run preview # serve dist
npm run lint
```

## Environment (optional)

The app runs with defaults (public RPCs, LI.FI integrator string in code). For production, configure dedicated RPC URLs and review LI.FI [integrator guidelines](https://docs.li.fi/).

## Deploy

**Live demo:** [https://sunpos.vercel.app](https://sunpos.vercel.app)

The repo includes [`vercel.json`](vercel.json) SPA rewrites so client routes like `/receive` work on [Vercel](https://vercel.com).

## Marketing / hackathon assets

Branded **logo**, **banner**, and **screenshots** (Pay + Receive + prefilled Pay link) are in [`docs/hackathon-assets/`](docs/hackathon-assets/). See that folder’s README for filenames and how to regenerate artwork with `scripts/generate-hackathon-assets.py`.

## License

[MIT](LICENSE)

## Disclaimer

This is hackathon/demo software. Test with small amounts. Review slippage, fees, and route details before signing transactions.
