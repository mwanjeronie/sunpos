# Dev3pack hackathon — paste into https://hack.dev3pack.xyz/member/projects

Log in first, then use the text below for each step.

## Step 1 — Project

**Project name (max 50)**  
`SunPOS`

**One-liner (max 120)**  
`Pay any merchant in USDC on Solana using tokens from EVM or Solana — powered by LI.FI cross-chain routing.`

**Partner track (optional)**  
Select **LI.FI** (fits the integration).

**Smart contract / program address**  
`EPjFWdd5AufqSSqeM2qN1xzybapC8GD4wEGGkZwyTDt1v`  
*(Solana native USDC mint — the asset merchants receive.)*

**Description (≤300 words)**  

SunPOS is a non-custodial checkout for freelancers and merchants who want to settle in **USDC on Solana** while customers pay from **wherever they hold crypto** (Ethereum, Arbitrum, Base, Optimism, Polygon, BSC, or Solana).

**Problem:** Payment fragmentation — buyers rarely hold the exact chain and token the seller prefers. Custodial processors add trust and friction.

**Solution:** Two pages: **Pay** lets a payer enter a Solana address and USDC amount, pick a source token, and get a LI.FI quote; execution is wallet-signed end-to-end. **Receive** lets sellers generate a **shareable link and QR** (`/?to=&amount=&label=`) that opens Pay pre-filled.

**How it works:** The app uses the LI.FI SDK (`getQuote`, `convertQuoteToRoute`, `executeRoute`) with wagmi/viem for EVM and Solana wallet adapters for Phantom/Solflare. Settlement is always native USDC on Solana.

**Tech stack (multi-select)**  
React, TypeScript, Vite, Solana, LI.FI SDK, wagmi, viem, Tailwind CSS.

---

## Step 2 — Images

Ready-made files live in **[`docs/hackathon-assets/`](./docs/hackathon-assets/)** (see [`README.md`](./docs/hackathon-assets/README.md) there).

| Portal field | Upload this file |
|----------------|------------------|
| **Project logo** | `docs/hackathon-assets/logo.png` (or `logo-512.png`) |
| **Project banner** | `docs/hackathon-assets/banner.png` (or `banner-1200x400.png`) |
| **Screenshots (up to 3)** | `screenshot-pay.png`, `screenshot-receive.png`, `screenshot-pay-prefilled.png` |

Regenerate logo/banner: `python3 scripts/generate-hackathon-assets.py` (needs Pillow).

---

## Step 3 — Links & video

| Field | Value |
|--------|--------|
| **Repository** | https://github.com/mwanjeronie/sunpos |
| **Live demo** | https://sunpos.vercel.app |
| **Video** | Optional: 1–2 min screen recording (connect wallet → get quote → explain Receive QR). |

---

## Step 4 — Team

Add your name, school/email, and roles as required by the form.

---

## Step 5 — Review & submit

Double-check LI.FI track is selected if you want partner judging, then submit before the platform deadline.

---

## Open source

Repo is public under **MIT** (`LICENSE`). Judges can clone and run `npm install && npm run dev`.
