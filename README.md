# E-Commerce Motion Graphics & SFX Video Engine

An automated, high-converting 9:16 vertical video production engine for e-commerce brands (fashion, organic foods, lifestyle, tech).

## Features
- **Deterministic 9:16 Rendering:** 1080x1920 @ 30fps using HTML5 + GSAP timeline controlled via `window.seek(t)`.
- **Large Kinetic Typography:** Giant 118px Anek Bangla headlines, neon lime highlighters, and animated strike-throughs.
- **Micro-Scene Pacing:** Fast 3-5s sentence-level visual cuts for maximum viewer retention.
- **Integrated SFX Pipeline:** 58+ frame-synchronized sound design cues (whooshes, pops, highlighter marker scratches, cash registers, typing, clicks).
- **Multi-Niche Theme Presets:** Ready-made color and layout presets for Organic Foods (Guur), Fashion (Panjabi, Pants), and Tech / SaaS.

## Quick Start
```bash
npm install puppeteer-core
node scripts/shot.js 2 10 25           # preview still frames
node scripts/render.js 0 120           # render MP4 video
python scripts/mix_sfx.py              # mix sound effects
```

## What's inside
```
SKILL.md                       HTML/GSAP engine skill (original)
skills/brand-beats-motion-design/  design + motion rules (read first)
skills/remotion-motion-video/  Remotion workflow skill
skills/brand-beats-video-sfx/  SFX Kit sound-design skill
templates/index.html           HTML/GSAP starter
remotion/                      Remotion project (TransitionSeries, spring motion, SfxLayer)
scripts/                       render.js, shot.js, mix_sfx.py, sfx_kit_mix.py, align_voiceover.py
assets/fonts, assets/vendor    shared fonts and GSAP
assets/sfx                     Pixabay SFX (see CREDITS.md)
assets/sfx-kit                 CC0 sounds from wyzowl/sfx-kit with sync/level data
examples/                      three finished Brand Beats OS videos as source
```

## Remotion quick start
```bash
cd remotion && ./setup.sh            # copies fonts + sounds into public/
cp /path/to/voiceover.mp3 public/vo.mp3
npm install && npm run studio        # live preview
npm run render                       # MP4
```

## Requirements
- Node.js (v18+)
- Google Chrome
- FFmpeg
- Python (v3.10+)

## License
Code: MIT. `assets/sfx-kit`: CC0 (wyzowl/sfx-kit). `assets/sfx`: Pixabay Content License.
Voiceovers and the meme image used in `examples/pani-khan` are not included; add your own (`img/pani.jpg`).
