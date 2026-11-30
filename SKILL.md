---
name: ecommerce-motion-graphics
description: Automated, high-converting 9:16 vertical motion graphics and SFX video generator for e-commerce brands (fashion, food, tech, lifestyle). Uses warm cream paper styling, 118px Anek Bangla kinetic typography, modular product/UI cards, and frame-accurate sound design.
---

# E-Commerce Motion Graphics & SFX Video Engine

This skill automates the production of high-converting, mobile-first (9:16) vertical motion graphics explainer videos for e-commerce brands, D2C products, and agencies.

## Core Visual Contract

1. **Aspect Ratio & Canvas:** 1080x1920 (9:16 vertical video), 30 fps.
2. **Background Aesthetic:** Warm cream/paper background (`#F6F1EA`) with subtle SVG fractal noise grain overlay (`#grain`) and dynamic ambient pastel blush blobs.
3. **Typography:**
   - Font: **Anek Bangla** (Weights 700 and 800) for headlines, **Inter** for UI badges, **JetBrains Mono** for metrics/prices.
   - Headline Scale: **112px – 118px** for primary headlines (screen-filling, instantly readable on vertical smartphone screens).
   - Accents: Neon lime green capsule highlighters (`[[keyword]]`) and red strike-throughs (`~~bad alternative~~`).
4. **Pacing:** Micro-scenes mapped sentence-by-sentence to voiceover timing (3 to 5 seconds per scene). Zero static holds.
5. **Sound Design (SFX):** Synchronized sound cues (`writing-highlighter`, `pop`, `click`, `notification`, `impact-drum`, `money-register` cha-ching, `typing`) mixed at -12 dB to -14 dB under voiceover.

---

## Brand & Product Themes

| Category | Background | Primary Accent | Ink / Text | Mood / Tone |
| :--- | :--- | :--- | :--- | :--- |
| **খাঁটি গুড় / ফুড (Food & Organic)** | `#FAF6EF` (Sugar Cream) | `#C88A2C` (Golden Jaggery) | `#352317` (Deep Molasses) | Pure, authentic, farm-to-table |
| **পাঞ্জাবি / প্রিমিয়াম ফ্যাশন (Fashion)** | `#F7F4EE` (Royal Ivory) | `#1A2536` (Royal Navy) + `#D4AF37` (Gold) | `#1A1918` (Ink Black) | Elegant, traditional, premium |
| **প্যান্ট / ট্রাউজার (Apparel)** | `#F4F2ED` (Charcoal Paper) | `#2E4036` (Deep Olive) | `#1E1D1B` | Durable, smart-casual, comfort |
| **Brand Beats OS / টেক (Tech & D2C)** | `#F6F1EA` (Warm Cream) | `#C8F03C` (Neon Lime) | `#1D1A17` (Dark Ink) | Fast, modern, high-tech |

---

## Reusable E-Commerce Component Library

- **`HeroProduct`:** High-resolution transparent cutout image floating with price tag (`৳৭৫০`), discount badge, and 4.9★ rating.
- **`PainPoint`:** Strikethrough of low-quality market alternatives (e.g., `~~ভেজাল চিনিযুক্ত গুড়~~` or `~~রং উঠে যাওয়া কাপড়~~`).
- **`FeatureGrid`:** 3 or 4 benefit tiles with crisp outline SVGs and pill badges.
- **`SocialProof`:** Verified customer chat screenshot, unboxing badge, or 5-star customer review pill.
- **`ComparisonCard`:** Side-by-side comparison (Traditional Market vs Brand Solution).
- **`OfferCTA`:** Cash on Delivery badge, nationwide delivery, and interactive comment typing (`HUNT` / `ORDER`).

---

## Production Workflow

1. **Inspect / Prepare Script & Audio:**
   - Measure total duration: `ffprobe -v error -show_format voiceover.mp3`.
   - Transcribe or read timestamps into 12 to 20 micro-scenes.
2. **Setup HTML / GSAP Timeline:**
   - Configure `index.html` with product cutout image, titles, and timed micro-scenes inside `build()`.
3. **Verify Stills:**
   - Run `node scripts/shot.js 2 8 15 30 60 90` to inspect rendered still frames.
4. **Deterministic Render:**
   - Run `node scripts/render.js 0 <duration> output.mp4` (Puppeteer CDP frame-by-frame screenshot piped to FFmpeg).
5. **Sound Design Pass:**
   - Map SFX cues in `scripts/mix_sfx.py`.
   - Run `python scripts/mix_sfx.py` to produce final master with balanced sound design.

---

## More in this repo

**Read in this order before making a video:**
1. `skills/brand-beats-motion-design/SKILL.md`: how the video looks and moves. Layout, type, the motion vocabulary with exact easings and springs, choreography, frame-by-frame determinism, UI recreation, scene recipes, and the QA checklist.
2. This file (HTML/GSAP) or `skills/remotion-motion-video/SKILL.md` (Remotion): the tooling.
3. `skills/brand-beats-video-sfx/SKILL.md`: the sound.

- **Remotion version:** `skills/remotion-motion-video/SKILL.md` and the `remotion/` template. Use it when the video is asked for "with Remotion".
- **Sound design with SFX Kit:** `skills/brand-beats-video-sfx/SKILL.md`. It uses 62 CC0 sounds from [wyzowl/sfx-kit](https://github.com/wyzowl/sfx-kit), kept in `assets/sfx-kit/` with their sync and level data. Mix with `scripts/sfx_kit_mix.py`: each sound starts at `moment − sync.at` and is lowered by its `under_voiceover_db` wherever it overlaps speech.
- **Voiceover timing:** `scripts/align_voiceover.py script.txt voiceover.mp3` finds every sentence's start and end without speech recognition.
- **Examples:** `examples/motion-graphics-v2` (Brand Beats OS, 4:44, 35 scenes), `examples/pani-khan` (meme-driven, 2:38) and `examples/customer-hunt` (the Remotion example). Each has its SFX cue sheet.
