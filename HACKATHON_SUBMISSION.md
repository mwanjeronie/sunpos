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

The form requires a **square logo** and a **wide banner** (see validation on step 2).

Quick placeholders (generated locally with Pillow, not in git):

```bash
mkdir -p submit-assets && python3 -c "
from PIL import Image
Image.new('RGB', (512, 512), (245, 197, 66)).save('submit-assets/logo.png')
Image.new('RGB', (1200, 400), (26, 26, 26)).save('submit-assets/banner.png')
"
```

Then upload `submit-assets/logo.png` and `submit-assets/banner.png`, and optionally add **screenshots** from:

- **Pay:** https://sunpos.vercel.app/
- **Receive:** https://sunpos.vercel.app/receive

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
