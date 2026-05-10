# Hackathon & marketing assets

Generated and captured for **Dev3pack** / portfolio use.

| File | Use |
|------|-----|
| **`logo.png`** | Square **1024×1024** project logo (hackathon “Project logo”). |
| **`logo-512.png`** | Same artwork at **512×512** (smaller uploads). |
| **`banner.png`** | Wide **1920×640** banner (~3:1). |
| **`banner-1200x400.png`** | Wide **1200×400** if the form prefers that ratio. |
| **`screenshot-pay.png`** | Full-page **Pay** landing ([sunpos.vercel.app](https://sunpos.vercel.app)). |
| **`screenshot-receive.png`** | Full-page **Receive** flow with sample address, amount, QR, and link. |
| **`screenshot-pay-prefilled.png`** | **Pay** page with query params (invoice label + prefilled recipient/amount). |

## Regenerate vector-style logo & banner

```bash
python3 scripts/generate-hackathon-assets.py
```

Requires **Pillow** (`pip install pillow` or use the project venv after `npm install` — Pillow is not a JS dependency; use system `python3` with `python3-pil` / `pip install pillow`).

## Recapture screenshots

Use a desktop browser or the Cursor browser tools against production, then save PNGs here (keep each under **1 MB** if the portal enforces that).

Suggested URLs:

- Pay: `https://sunpos.vercel.app/`
- Pay (prefilled): `https://sunpos.vercel.app/?to=7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU&amount=25&label=Demo+payment`
- Receive: `https://sunpos.vercel.app/receive` (fill form for QR + link)
