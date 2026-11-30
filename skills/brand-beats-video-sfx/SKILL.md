---
name: "brand-beats-video-sfx"
description: "Add sound effects to a finished motion-graphics video (HTML/GSAP or Remotion) using the CC0 wyzowl/sfx-kit, timed to the animation and mixed under the voiceover."
---

# Sound effects for Brand Beats motion videos

Source: https://github.com/wyzowl/sfx-kit (320 sounds, CC0, WAV 48 kHz). Clone it with `git clone --depth 1`, then read its `GUIDE.md` and use `sounds.json` for every sound's data.

## Rules from the kit
- Start each sound at **moment − sync.at**. For whooshes the moment is the fastest point of the move. For risers, reverse whooshes and zip-ins it is the arrival. For pops, clicks and hits it is the frame something appears or lands.
- Level: base **−3 dB** (our ElevenLabs voiceovers sit near −18.7 LUFS). Add the sound's `under_voiceover_db` wherever its body (from `timing.onset` to `timing.body_end`) overlaps speech. Find speech with ffmpeg `silencedetect=noise=-35dB:d=0.2`.
- Never put `avoid_for` "On top of speech" sounds (stings, booms, big drums) under dense narration unless they are lowered further. Logo stings go at the end card.
- Final mix: voiceover + SFX bed, `amix normalize=0`, `+2.5 dB`, `alimiter limit=0.89`. This lands at about −16 LUFS.

## Moment → sound (what we use)
- Scene transition: `whoosh-medium-soft` or `whoosh-slow-soft`, timed to the peak of the crossfade.
- Card, pill or icon pops in: `pop-medium-in`, or `pop-small-in` for small items.
- List or steps appearing in order: `tone-step-1` … `tone-step-5`.
- Slide-in card: `swish-medium` or `whoosh-medium-soft`.
- Stamp, slam or landing: `impact-medium-soft` or `impact-light-firm`. Use `impact-deep-hard` for a dramatic beat.
- Logo or brand reveal: `riser-1s-soft` (its arrival on the reveal) plus `shimmer-medium-bright`.
- Chat bubble in or out: `notification-message-in-soft` or `notification-message-out-soft`. Typing: `keyboard-typing-steady-medium`.
- Success or ticks: `notification-success-soft` or `-chime`, with `writing-pen-tick`. Errors: `notification-error-soft` or `notification-failure-knock`. Blocked: `digital-denied`.
- Counters: `data-countup-medium`, then `data-number-land`. Falling numbers: `data-decrease-medium`. Charts: `data-chart-reveal` or `data-bar-grow`.
- Money: `money-register` or `money-coin-drop`. AI or scanning: `digital-scan-clear` or `digital-process-clear`. Chaos: `digital-glitch-clear` or `phone-vibrate-table`.
- Water or "পানি খান" meme: `transform-fill` (a glass filling) plus `foley-glass-touch` (a clink).
- Cursor click: `click-mouse-medium`. Toggle: `click-toggle-on-medium`.
- End card: `sting-warm-short`.

## Workflow
1. List every visible event with its absolute time, using the animation code (cue times, spring and tween starts).
2. Write a cue list of `(moment, sound_id, extra_db)`.
3. **HTML/GSAP videos:** build the SFX bed in numpy (decode each WAV with ffmpeg to f32 stereo 48k, place it, apply the gain). Mix it with the voiceover and mux with `-c:v copy`, so the video is not re-rendered.
4. **Remotion videos:** copy the WAVs into `public/sfx/` and write `src/sfx-cues.json` with `{moment, sound, start, db}`. Add an `SfxLayer` that maps each cue to `<Sequence from={round(start*fps)} layout="none"><Audio src={staticFile('sfx/'+sound+'.wav')} volume={10**(db/20)} /></Sequence>`. Render audio only with `renderMedia({codec:'wav'})` and mux with the existing video using `-c:v copy`.
5. Check the result: integrated loudness and peaks with `ebur128=peak=true`. Confirm the SFX are present by subtracting the voiceover from the mix at a few cue times.
6. Deliver the `_SFX.mp4` next to the original. Keep the cue lists and scripts in the project folder.