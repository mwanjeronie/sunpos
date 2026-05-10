#!/usr/bin/env python3
"""Generate SunPOS logo, banner, and optional social card for hackathon submissions."""

from __future__ import annotations

import math
import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent.parent / "docs" / "hackathon-assets"
MUSTARD = (245, 197, 66)
MUSTARD_DARK = (220, 170, 40)
INK = (26, 26, 26)
CREAM = (255, 252, 245)
MUTED = (120, 118, 112)


def load_font(size: int) -> ImageFont.FreeTypeFont:
    for path in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ):
        if os.path.isfile(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def draw_sun_icon(draw: ImageDraw.ImageDraw, cx: float, cy: float, r: float, ink: tuple[int, int, int]) -> None:
    """Simple sun: circle + 8 rays."""
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=ink)
    for i in range(8):
        a = i * math.pi / 4
        x1 = cx + (r + 4) * math.cos(a)
        y1 = cy + (r + 4) * math.sin(a)
        x2 = cx + (r + 22) * math.cos(a)
        y2 = cy + (r + 22) * math.sin(a)
        draw.line((x1, y1, x2, y2), fill=ink, width=max(4, int(r // 8)))


def make_logo(size: int = 1024) -> Image.Image:
    img = Image.new("RGB", (size, size), MUSTARD)
    draw = ImageDraw.Draw(img)
    pad = int(size * 0.08)
    draw.rounded_rectangle((pad, pad, size - pad, size - pad), radius=int(size * 0.12), fill=CREAM, outline=INK, width=max(3, size // 200))

    sun_r = size * 0.11
    draw_sun_icon(draw, size * 0.5, size * 0.36, sun_r, INK)

    font_title = load_font(int(size * 0.14))
    font_sub = load_font(int(size * 0.045))
    title = "SunPOS"
    sub = "USDC on Solana"
    tw, th = draw.textbbox((0, 0), title, font=font_title)[2:]
    sw, _ = draw.textbbox((0, 0), sub, font=font_sub)[2:]
    draw.text(((size - tw) // 2, int(size * 0.52)), title, font=font_title, fill=INK)
    draw.text(((size - sw) // 2, int(size * 0.68)), sub, font=font_sub, fill=MUTED)
    tiny = load_font(int(size * 0.032))
    tag = "LI.FI · Solana"
    tw2, _ = draw.textbbox((0, 0), tag, font=tiny)[2:]
    draw.text(((size - tw2) // 2, int(size * 0.82)), tag, font=tiny, fill=MUTED)
    return img


def make_banner(w: int = 1920, h: int = 640) -> Image.Image:
    img = Image.new("RGB", (w, h))
    draw = ImageDraw.Draw(img)
    for x in range(w):
        t = x / (w - 1) if w > 1 else 0
        r = int(INK[0] + (MUSTARD_DARK[0] - INK[0]) * t * 0.85)
        g = int(INK[1] + (MUSTARD_DARK[1] - INK[1]) * t * 0.85)
        b = int(INK[2] + (MUSTARD_DARK[2] - INK[2]) * t * 0.85)
        draw.line([(x, 0), (x, h)], fill=(r, g, b))

    sun_cx, sun_cy = w * 0.12, h * 0.48
    draw_sun_icon(draw, sun_cx, sun_cy, h * 0.12, MUSTARD)

    f1 = load_font(int(h * 0.16))
    f2 = load_font(int(h * 0.055))
    f3 = load_font(int(h * 0.04))
    title = "SunPOS"
    line1 = "Cross-chain payments → USDC on Solana"
    line2 = "Non-custodial · Powered by LI.FI"
    tx = int(w * 0.22)
    ty = int(h * 0.22)
    draw.text((tx, ty), title, font=f1, fill=CREAM)
    draw.text((tx, ty + int(h * 0.2)), line1, font=f2, fill=CREAM)
    draw.text((tx, ty + int(h * 0.34)), line2, font=f3, fill=MUTED)
    return img


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    logo = make_logo(1024)
    logo.save(OUT / "logo.png", optimize=True)
    # Square smaller variant under 500KB if needed
    make_logo(512).save(OUT / "logo-512.png", optimize=True)

    banner = make_banner(1920, 640)
    banner.save(OUT / "banner.png", optimize=True)
    make_banner(1200, 400).save(OUT / "banner-1200x400.png", optimize=True)

    print("Wrote:", *(p.name for p in sorted(OUT.glob("*.png"))))
    for p in OUT.glob("*.png"):
        print(f"  {p.name}: {p.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
