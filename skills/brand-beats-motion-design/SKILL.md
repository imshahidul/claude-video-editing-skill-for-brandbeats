---
name: brand-beats-motion-design
description: The design and motion rules behind Brand Beats 9:16 explainer videos. Covers layout, type, colour, how every element enters, moves and leaves, frame-by-frame determinism, scene recipes, UI recreation, and how motion maps to sound. Read before writing any scene, in GSAP or Remotion.
---

# Brand Beats motion design system

This file explains how the videos should look and move. `SKILL.md` (HTML/GSAP) and `skills/remotion-motion-video` explain the tooling. `skills/brand-beats-video-sfx` explains the sound. Every number here comes from the three shipped videos in `examples/`.

---

## 1. Canvas and layout

- **Canvas:** 1080 × 1920, 30 fps. Safe margins are 50 to 70 px on the left and right. Nothing important goes in the top 90 px or the bottom 120 px, where phone UI covers it.
- **Three vertical zones per scene:**
  - **Header:** y 100 to 330. One or two lines of kinetic headline.
  - **Stage:** y 300 to 1450. The hero visual: a card, phone, grid or diagram.
  - **Caption:** y 1450 to 1780. The punchline, stamp or summary pill.
- **Fill the frame.** The lower half must not sit empty for more than about 2 s. If the stage ends early, add a caption, a pill, a counter card or a second row of cards.
- **Width checks:**
  - A headline must fit in 960 px.
  - At 120 px, that means about 14 Bangla characters per line. At 80 px, about 22.
  - Split long sentences across two stacked `K` lines rather than shrinking below 66 px.
- **Grids:**
  - Two columns: x 50 and 555, card width 475.
  - Three columns: x 80, 400 and 720, width 280.
  - Full width: x 60 to 70, width 940 to 960.
  - Row pitch: card height + 20 to 30 px.

## 2. Look

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#F6F1EA` | Background of every light scene |
| Ink | `#1D1A17` | Text, dark buttons, AI chat bubbles |
| Lime | `#C8F03C` (dark lime `#9BC21B`) | Markers, success fills, logo, glows |
| Muted | `#857E74` | Secondary lines, setup text above a punchline |
| Red | `#E5484D` | Loss, error, fake, strike-throughs |
| Green | `#16A34A` | Status OK, Delivered, Active |
| Amber | `#F59E0B` | Warning, Placed, Incomplete, "needs approval" |
| Violet | `#5B4BFF` | Only inside recreated Brand Beats OS panels (its real button colour) |
| Sand | `#F1ECE3` | Inner wells, customer chat bubbles, icon tiles |

- **Background:** paper, two lime radial blobs (about 0.3 to 0.42 alpha) drifting slowly with sine waves, one white blob, and an SVG fractal-noise grain at 5 % opacity on top of everything.
- **Dark scenes:** `radial-gradient(#26301a → #121610 → #0c0e0b)`. Use them for emotional beats: loss, "you're an employee", AI orb, HUNT lock-on. Use at most one dark scene in every 4 to 5 scenes.
- **Cards:**
  - Corner radius 36 (pills 999, icon tiles 0.3 × size).
  - Shadow: `0 40px 90px -24px rgba(70,58,25,.28), 0 0 0 1.5px rgba(40,32,10,.05)`.
  - An active or selected card gets a `0 0 0 4–6px #C8F03C` ring plus a lime glow.
- **Type:**
  - Headlines: Anek Bangla 700, 76 to 170 px, line height 1.18, letter spacing −0.01em.
  - UI text: Inter (falls back to Hind Siliguri for Bangla).
  - Prices and IDs: JetBrains Mono.
  - The Solène storefront: Instrument Serif italic.
  - Setup line: muted 56 to 70 px. Punchline: ink 96 to 150 px.
- **Emphasis inside headlines:**
  - `[[lime marker]]` for the key benefit, at most one per line.
  - `~~red strike~~` for the old way or the wrong belief.
  - `{{red word}}` for danger.
- **Icons:** stroke icons at a 24 viewBox, stroke 1.9, round caps. Put them in tiles with lime, sand or brand-colour fills. Never use emoji as icons, except inside chat bubbles for realism.

## 3. Motion vocabulary

Use only these moves, with these exact settings.

### Entrances
| Move | GSAP | Remotion | Use |
| --- | --- | --- | --- |
| **Rise** (default) | from `{opacity:0, y:50}`, 0.8 s `expo.out` | `spring` damping 15, stiffness 120, mass 0.8; y 60 → 0 | Cards, panels |
| **Pop** | from `{scale:.6, y:20}`, 0.75 s `back.out(1.7)` | spring damping 11, stiffness 160, scale 0.55 → 1 | Chips, pills, icons, badges, avatars |
| **Kinetic words** | each word from `{y:70, blur:10px}`, 0.85 s `expo.out`, stagger 0.075 s | spring damping 16, stiffness 140, stagger 0.07 s | Every headline |
| **Slide** | from `x:±200 to 300` | `In x={-250}` | Stacked rows, comparison cards, steps |
| **Drop** | from `y:-900`, `bounce.out` 0.8 s | | Workload piling up (stacked cards) |
| **Stamp** | from `{scale:2, rotation:-8}` → rotation −3 to −4, 0.5 s `back.out(2)` | `In s={2} y={0}` | Verdicts: "ক্লিকই করেনি", "বাতিল", "HUNT" |
| **Swing** | from `y:-1300, rotation:-14`, then `elastic.out(1,.35)` | | Hanging ID card, lanyard |
| **Grow** | `scaleY` or `scaleX` 0 → 1 from the origin edge, 0.6 to 1 s | `interpolate` | Bars, progress lines, marker swipes |
| **Draw** | `strokeDashoffset` L → 0 | same | Paths, roads, chart lines, connectors |

### Emphasis
- **Marker:** `scaleX` 0 → 1 from the left, 0.5 to 0.6 s `inOut cubic`, starting 0.25 s after its word lands.
- **Strike:** `scaleX` 0 → 1, 0.35 to 0.4 s, timed to the word in the voiceover that negates it.
- **Ring and glow:** to select a card or button, add a lime ring, or pulse it with `0 0 0 (8 + sin(t·6)·6)px`.
- **Shake:** `wig(el, t0, t1, amp, freq)`, with amplitude shaped by `sin(π·progress)`. Use it for chaos, overload and errors. Use amplitude 4 to 10 px, never more.
- **Counters:** count from 0 with `easeOutCubic` over 1.2 to 2.5 s. Use Bangla digits (`bn()`) with the `৳` sign and en-IN grouping. Land on the exact number.

### Exits and transitions
- **Inside a scene:** a phase leaves with `opacity 0, y −60 to −80, blur 10px`, 0.35 to 0.45 s `power2.in`. The next phase starts 0.1 to 0.3 s after.
- **Between scenes (GSAP):**
  - Incoming: `scale 1.06 → 1` and `blur 16 → 0`, 0.6 s `power3.out`, starting 0.22 s before the cut.
  - Outgoing: `scale 0.94` and `blur 14`, 0.5 s `power2.in`, starting 0.26 s before the cut.
- **Between scenes (Remotion):** `TransitionSeries` with 14-frame `fade`, `slide` (`from-bottom` / `from-right`) or `wipe`. Mostly fade, and a slide or wipe every 3 to 4 cuts.

### Idle motion (nothing is ever still)
- **Camera:** each scene's content sits in a `Cam` that pushes 1.00 → 1.04 linearly across the scene. Use 1.0 to 1.02 for scenes with their own camera moves.
- **Floating:** chips, pills and cards drift with `translate(sin(t·0.9+φ)·0.6A, sin(t+φ)·A)`, where A is 6 to 16 px. Give each element its own phase φ.
- **Loops:** orbits (cards on a tilted ellipse, depth by `cos` for scale, opacity and z-index), radar sweeps (`conic-gradient` rotating), pulsing rings (scale 0.55 → 1.45, opacity fading), typing dots, blinking carets.
- **Rule:** at any frame, at least one thing on screen is moving. Something new enters every 0.8 to 1.5 s. A complete hold longer than 2 s is a bug.

### Camera moves for long lists
- Put the items on a tall "world" (`height 4000–5000`, with a subtle 60 px grid). Move the world's `y` to frame each item as it is narrated: 1.1 s `power3.inOut`, starting 0.45 s before the item's cue.
- End with a zoom-out (`scale .33`) that shows the whole map, plus a summary headline.

## 4. Choreography: the order things happen in a scene

1. **0.0 to 0.2 s:** the scene transition lands. The headline's first word starts.
2. **0.2 to 0.6 s:** the hero visual rises or pops in (a phone, card or grid).
3. **On each cue word in the voiceover:** the matching element enters, so the viewer sees exactly what they hear. Cue times come from `scripts/align_voiceover.py`. Inside a sentence, split it at commas in proportion to character count.
4. **Groups** (a list of roles, 10 people, feature tiles) enter staggered: 0.06 to 0.25 s apart for small items, or one per narrated item.
5. **The punchline** enters last, in the caption zone, with a marker or stamp.
6. **Within the last 0.3 s:** nothing new enters. The transition takes over.

Pacing:
- Scenes last 3 to 11 s. Cut on sentence starts.
- A sentence over about 10 s gets internal phases. Example: "reasons" shows three cards one after another, then the Purchase button with a cursor.
- At most two unrelated things enter at the same instant.

**Cursor demos:**
1. The cursor moves for 0.7 to 1.2 s with `inOut cubic` from off-target to the button.
2. It presses: scale 0.94 for 0.1 to 0.25 s, and the button scales the same way.
3. The result (colour change, "Approved", "Connected") appears 0.15 s later.
4. The cursor fades out 0.3 s after that.

**Chat demos:**
- Messages stack from the bottom. Each new bubble grows from 0 height over 0.5 s, so the older ones get pushed up.
- Customer bubbles: sand, on the left. AI or brand bubbles: ink, on the right, with a small lime `AI` chip and a meta line ("AI · ব্যবসার নিয়ম মেনে").
- Typing dots show for 1 to 2 s before an AI reply.
- Form fields fill by typing graphemes (`Intl.Segmenter('bn')`) at 14 to 24 characters per second.

## 5. Frame-by-frame determinism (how the code must work)

Every pixel must be a pure function of time `t`. The renderer jumps to arbitrary frames, renders them in parallel chunks, and never "plays" the page.

- **Never use:**
  - CSS `transition` or `@keyframes`
  - `setTimeout` or `requestAnimationFrame` loops
  - `Date.now()`
  - unseeded `Math.random()`
  - state that accumulates frame to frame
- **GSAP build:**
  1. Create one `gsap.timeline({paused:true})`.
  2. Set start states at build time with `gsap.set`, then add `tl.to(...)` at absolute times. Use `fromTo(..., {immediateRender:false})` only for a repeated tween on the same property.
  3. `window.seek = t => { tl.seek(t, false); updaters.forEach(f => f(t)); }`.
  4. Put everything continuous (counters, typing, orbits, blobs, wiggles, cursor paths, SVG dash offsets) in an **updater** `t => {...}` that sets styles from `t` alone.
  5. Wait for `document.fonts.ready` and every image to load, measure heights, then set `window.READY = true`.
- **Scope bug to avoid:** each scene's DOM node must be its own `const` (for example `const s7_ = S(...)`). Updater closures that capture a shared `let s` all end up pointing at the last scene.
- **Rendering (GSAP):** use Puppeteer at a 1080×1920 viewport. For each frame `f` in the range, call `seek(f/30)`, run CDP `Page.captureScreenshot` (JPEG, quality 92), and pipe it to ffmpeg (`image2pipe`, libx264 `-crf 18 -preset veryfast -pix_fmt yuv420p`). Render in 2 to 4 chunks in parallel, join them with the concat demuxer `-c copy`, then add the audio with `-c:v copy`.
- **Remotion:**
  - Derive everything from `useCurrentFrame()`. Never animate through `useState` or effects.
  - Wrap scenes in `SceneStart` so cues are written in absolute voiceover seconds.
  - Load images through `<Img src={staticFile()}>` and fonts through `@remotion/fonts`.
  - Use `spring({frame: f - (t0 - s0)·fps})` for entrances and `interpolate(..., {extrapolate: 'clamp', easing})` for ramps.
- **Performance:** use `filter: blur` only during entrances, exits and transitions. Do not use `backdrop-filter`. Hide scenes that are off screen (`visibility:hidden` / `autoAlpha:0`). On 2 CPUs, about 6 fps per worker is normal.

## 6. Recreating UI and products (never paste screenshots)

- **Rebuild each UI screen as real HTML or JSX:**
  - Copy its structure, labels, numbers and the colours that carry meaning: the violet Brand Beats OS buttons, status pill colours, the green "নিট লাভ" banner, the `ডুপ্লিকেট (20)` tab.
  - Set it on the paper palette so it matches the video.
  - Keep real-looking data: order IDs `ORD-00xx`, masked phones `017••-•••812`, `৳2,499`.
- **Products:** crop them from the client's screenshots, upscale ×3 with Lanczos, and cut them out with `rembg` (u2net). Trim to the bounding box, and throw away cut-outs with leftover blobs. Show them on sand wells or cream cards. Use a dark-card crop where a cut-out fails (for example, perfume on black).
- **Storefront:** use the Solène wardrobe pattern:
  - Paper `#E9DFD0` background with a huge italic serif headline ("Tailored / for the city.").
  - The hero product in the centre with a soft floor shadow.
  - Eight look cards orbiting on an ellipse tilted −10°.
  - A "LOADING LOOKS 000%" counter, a `01 / 05 · EID` mono label, the price and an `Add to bag` ink pill.
- **Phone mockups:** `#111` bezel 14 px, radius 84, a Dynamic Island, the screen scaled from a 552 × 1192 design. Put lime callout pills outside the phone, timed to each feature word.
- **Client images:** a still or meme the client supplies (for example the "নেন, পানি খান" image) goes in a big lime-ringed card. Give it a slow Ken Burns zoom (1.04 → 1.16), a glass counter and the caption above it. Do not commit such images to public repos.

## 7. Scene recipe library (pick by narrative beat)

| Beat in the script | Recipe | Example |
| --- | --- | --- |
| Hook question | Setup line + big kinetic line + hero object with pulsing rings, then supporting chips around it, then a stamp | Motion v2 S1, Hunt S1 |
| "You have to do all of this" | Camera pan down a task graph, each node narrated, then a zoom-out | Motion v2 S2 |
| Cost or pain | Avatars or cards + a red counter + a bar filling | Motion v2 S3, Hunt S12 |
| Overload | Cards dropping in with `bounce.out` + red badges + shake | Pani F, Motion v2 S4 |
| Emotional low | A dark scene, a big white line, the object dissolving (blur and fade) | Hunt S5, Motion v2 S5 |
| Brand reveal | Dark → lime orb `expo.out` + pulsing rings + logo pop + wordmark rising with blur | Motion v2 S6, Pani H |
| Product demo, chat | Inbox card, staggered bubbles, an AI context card, typing, a product card, then the order flying to OMS | Motion v2 S8 |
| Status or system change | Table row highlighted → value counts down → red fill and a "Stock Out" pop → toast | Motion v2 S10 |
| Data or analytics | 2×2 insight cards, each with a growing chart, then a KPI row with counters, then a zoom out to "এক জায়গায়" | Motion v2 S11, S14 |
| Many sources → one | Tiles scattered with jitter → orbit around a lime core with lines drawn in | Motion v2 S19–21, Pani T |
| Steps or lifecycle | A ring with nodes, an arc drawing, a centre label swapping per step | Motion v2 S29 |
| Funnel | Horizontal bars with counters, then blur plus "?" for "if you don't know" | Motion v2 S26 |
| Odds math | A 10 × 10 dot grid, a subset recoloured, then those dots flying into a dashed "lost" box | Hunt S13 |
| Permission or control | Toggles switching on, then an approval card, then a cursor clicking Approve | Motion v2 S17 |
| Before / after | Two stacked cards: the old way dims or gets a red X, the new way gets a lime ring | Pani L, Hunt S12 |
| Lock-on | Crosshair `scale 2.2 → 1` with rotation, a "TARGET LOCKED" chip, a big title | Hunt S9 |
| CTA | A social post card, comments popping, the user's comment typing the keyword, a big lime stamp of the keyword | Pani U, Hunt S15 |
| End card | A pulsing lime orb, logo pop, wordmark, a tagline pill `Create. Connect. Grow.`, the URL in mono | all |

## 8. Motion → sound (one rule set)

Every visible motion gets at most one sound, placed by `skills/brand-beats-video-sfx`.

| Motion | Sound |
| --- | --- |
| Scene transition | `whoosh-medium-soft` / `whoosh-slow-soft`, timed to the transition's midpoint |
| Rise or slide of a card | `swish-medium` or `whoosh-medium-soft` |
| Pop of a chip, avatar or icon | `pop-small-in` / `pop-medium-in` |
| Staggered list | `tone-step-1…5` rising |
| Stamp or drop landing | `impact-medium-soft` / `impact-light-firm` |
| Reveal | `riser-1s-soft` arriving at the reveal + `shimmer-medium-bright` |
| Counter | `data-countup-*` then `data-number-land` |
| Chat in or out | `notification-message-in/out-soft` |
| Typing | `keyboard-typing-steady-medium` |
| Success / error | `notification-success-*` / `notification-error-soft`, `digital-denied` |
| Cursor click | `click-mouse-medium` |
| End card | `sting-warm-short` |

Too many sounds is a mix bug. Skip sounds on idle motion and on elements entering less than 0.15 s apart.

## 9. QA before the full render

Render stills at the busiest moment of every scene, plus the frame just after each transition. Tile them into contact sheets. Check:

- No headline is clipped at the 1080 px edges.
- No dark text on dark scenes, and no white text on paper.
- The lower half is filled.
- Nothing overlaps unintentionally (callouts may overlap the phone; text may not overlap cards).
- Every element that should exist at that time exists, so the cue timing fired.
- Product cut-outs are clean.
- Bangla conjuncts render correctly. Words are split on spaces only, never into characters.

After the render: make a 1-frame-per-5-seconds contact sheet of the MP4, and measure loudness (`ebur128`): about −16 LUFS integrated, peaks under −1 dBTP.
