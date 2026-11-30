---
name: remotion-motion-video
description: Build a 9:16 Bangla motion-graphics explainer in Remotion from a script and an ElevenLabs voiceover, synced sentence by sentence, with SFX Kit sound design. Use when a Brand Beats video is asked for "with Remotion".
---

# Remotion motion video (Brand Beats style)

Read `skills/brand-beats-motion-design/SKILL.md` first: it defines the look, the motion vocabulary and the scene recipes. This file covers only the Remotion mechanics.

The template is in `remotion/` in this repo. `src/Scenes.tsx` holds the Customer Hunt video as a full worked example.

## 1. Timing first
- `python scripts/align_voiceover.py script.txt voiceover.mp3 > align.json`. This gives every sentence's start and end, snapped to real pauses.
- Do not use Whisper for these Bangla voices: it detects the wrong language and prints Telugu or other text.
- Choose scene cuts at sentence starts (aim for 3 to 10 s scenes), and list them in `CUTS` in `src/Main.tsx`.
- Inside a sentence, place cues by splitting it at commas in proportion to character count.

## 2. Timeline the Remotion way
- `<TransitionSeries>` joins the scenes. Give each `<TransitionSeries.Sequence>` a length of `(next cut − cut) × fps + TR` (except the last). The next scene then starts exactly on its cut, and the transition overlaps the end of the outgoing scene.
- Wrap every scene in `<SceneStart.Provider value={cut}>`. Then every cue inside a scene is written in **absolute voiceover seconds** (`useT()`, `useSpring()(t0)`), and moving a cut never breaks the sync.
- The voiceover plays from `<Audio src={staticFile('vo.mp3')} />`. SFX play from `<SfxLayer/>`: one `<Sequence from layout="none"><Audio volume/></Sequence>` per cue, read from `src/sfx-cues.json`.
- Load fonts with `@remotion/fonts` `loadFont`. Give the Anek Bangla files `unicodeRange` values so the Bengali and Latin files can share one family name.

## 3. Building blocks (`src/ui.tsx`)
- `K`: kinetic headline that springs in word by word. Mark words with `[[lime marker]]`, `~~red strike~~` (set `strikeAt`), or `{{red word}}`. On dark scenes pass `color="#fff"`, otherwise the text renders in ink and is invisible.
- `In` and `Pop` (spring entrances, with an optional `out`), `Count`, `Type` (types Bangla by grapheme), `Cam` (slow push-in), `Dark`, `Cursor`, `Card`, `Pill`, `Chip`, `Icon`, `Logo`, `Phone` (the Solène-style store).
- Style: cream `#F6F1EA` with drifting lime blobs and grain. Lime `#C8F03C`, ink `#1D1A17`. Headlines 76 to 150 px in Anek Bangla. Fill the 1920 px height: do not leave the lower half empty for long.

## 4. Check, then render
- `node preview.mjs <dir> 2.5 14.8 33.9 …` renders stills with `renderStill`. Look at the busiest moments before rendering the full video.
- `node render.mjs` runs `renderMedia` (h264, crf 18, jpeg 92). On 2 CPUs, a 2-minute video takes about 12 minutes.
- Changed only the sound? Run `node render-audio.mjs` (`codec:'wav'`, about 4 minutes), then mux it with `ffmpeg -c:v copy` and add `volume=2.5dB,alimiter=limit=0.89`.

## 5. Sound
Follow `skills/brand-beats-video-sfx/SKILL.md`. Build `sfx-cues.json` with `scripts/sfx_kit_mix.py` (its `build()` returns the start and dB for every cue).

## Gotchas we hit
- The cut-out of the light-blue blazer has a smudge at the bottom. Use the teal, lavender or grey blazer instead.
- With GSAP/HTML builds, never let updater closures share one `let s` scene variable. Give each scene its own `const`.
- `rm` can be blocked in some sessions. Write to new directories instead of deleting.
- A film still or meme photo the user supplies can be used in their video, but do not commit it to a public repo.
