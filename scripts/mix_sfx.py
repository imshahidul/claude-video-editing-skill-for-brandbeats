import json
import os
import subprocess
import wave

# Sound Design Cues for Brand Beats OS - Customer Hunt (122.04s)
# Each cue has time (seconds), file path, volume (0.0 - 1.0)
CUES = [
    # Scene 1: Hook
    {"time": 0.8, "file": "sfx/pop.mp3", "vol": 0.35},
    {"time": 1.0, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.40},
    {"time": 1.8, "file": "sfx-kit/sounds/data/data-countup-short.wav", "vol": 0.30},

    # Scene 2: Form filled & Exit
    {"time": 4.5, "file": "sfx-kit/sounds/whooshes/whoosh-medium-soft.wav", "vol": 0.35},
    {"time": 5.4, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.40},
    {"time": 7.8, "file": "sfx-kit/sounds/interface/click-hover-soft.wav", "vol": 0.35},
    {"time": 8.5, "file": "sfx-kit/sounds/interface/click-button-medium.wav", "vol": 0.40},
    {"time": 9.2, "file": "sfx/error.mp3", "vol": 0.35},

    # Scene 3: 10 in 2
    {"time": 11.8, "file": "sfx-kit/sounds/whooshes/whoosh-medium-soft.wav", "vol": 0.35},
    {"time": 12.8, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.40},
    {"time": 13.6, "file": "sfx-kit/sounds/notifications/notification-error-soft.wav", "vol": 0.38},
    {"time": 14.0, "file": "sfx/pop.mp3", "vol": 0.35},

    # Scene 4: Where did they go?
    {"time": 16.2, "file": "sfx-kit/sounds/whooshes/whoosh-medium-soft.wav", "vol": 0.35},
    {"time": 17.2, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.40},
    {"time": 18.6, "file": "sfx/ping.mp3", "vol": 0.35},

    # Scene 5: 3 Reasons
    {"time": 20.5, "file": "sfx-kit/sounds/whooshes/whoosh-medium-soft.wav", "vol": 0.35},
    {"time": 20.8, "file": "sfx/pop.mp3", "vol": 0.35},
    {"time": 23.0, "file": "sfx/pop.mp3", "vol": 0.35},
    {"time": 25.8, "file": "sfx/pop.mp3", "vol": 0.35},
    {"time": 28.2, "file": "sfx-kit/sounds/writing-and-drawing/writing-marker-draw.wav", "vol": 0.40},

    # Scene 6: Most websites lost
    {"time": 30.0, "file": "sfx-kit/sounds/digital/digital-glitch-clear.wav", "vol": 0.30},
    {"time": 32.5, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.40},
    {"time": 35.5, "file": "sfx-kit/sounds/notifications/notification-failure-knock.wav", "vol": 0.35},

    # Scene 7: But in Brand Beats OS
    {"time": 40.0, "file": "sfx-kit/sounds/cinematic-hits/cinematic-drum-big.wav", "vol": 0.45},
    {"time": 42.0, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.40},
    {"time": 42.6, "file": "sfx/pop.mp3", "vol": 0.35},

    # Scene 8: Incomplete order catch
    {"time": 45.0, "file": "sfx-kit/sounds/whooshes/whoosh-medium-soft.wav", "vol": 0.35},
    {"time": 47.4, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.40},
    {"time": 49.5, "file": "sfx-kit/sounds/notifications/notification-success-soft.wav", "vol": 0.38},

    # Scene 9: Dashboard tracking
    {"time": 54.0, "file": "sfx-kit/sounds/whooshes/whoosh-medium-soft.wav", "vol": 0.35},
    {"time": 55.0, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.38},
    {"time": 56.0, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.38},
    {"time": 57.0, "file": "sfx/pop.mp3", "vol": 0.32},
    {"time": 58.8, "file": "sfx/pop.mp3", "vol": 0.32},

    # Scene 10: CUSTOMER HUNT!
    {"time": 62.5, "file": "sfx-kit/sounds/risers-and-fallers/riser-2s-soft.wav", "vol": 0.35},
    {"time": 63.5, "file": "sfx-kit/sounds/impacts/impact-deep-hard.wav", "vol": 0.45},
    {"time": 65.2, "file": "sfx/pop.mp3", "vol": 0.35},

    # Scene 11: AI recovery bot
    {"time": 70.0, "file": "sfx-kit/sounds/whooshes/whoosh-medium-soft.wav", "vol": 0.35},
    {"time": 71.8, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.40},
    {"time": 72.2, "file": "sfx-kit/sounds/notifications/notification-message-in-soft.wav", "vol": 0.38},
    {"time": 74.5, "file": "sfx-kit/sounds/notifications/notification-message-out-soft.wav", "vol": 0.38},
    {"time": 76.2, "file": "sfx-kit/sounds/notifications/notification-message-in-soft.wav", "vol": 0.38},
    {"time": 77.8, "file": "sfx-kit/sounds/money/money-register.wav", "vol": 0.45},  # Cha-Ching!

    # Scene 12: Don't waste ad money
    {"time": 80.0, "file": "sfx-kit/sounds/whooshes/whoosh-medium-soft.wav", "vol": 0.35},
    {"time": 82.0, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.40},
    {"time": 84.2, "file": "sfx/pop.mp3", "vol": 0.35},

    # Scene 13: 100 vs 20 Math Funnel
    {"time": 90.0, "file": "sfx-kit/sounds/whooshes/whoosh-medium-soft.wav", "vol": 0.35},
    {"time": 95.0, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.40},
    {"time": 98.5, "file": "sfx/ping.mp3", "vol": 0.35},

    # Scene 14: Brand Beats OS Hunt Power Statement
    {"time": 104.0, "file": "sfx-kit/sounds/booms-and-bass/boom-hit-medium.wav", "vol": 0.45},
    {"time": 107.2, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.40},
    {"time": 108.0, "file": "sfx/pop.mp3", "vol": 0.35},

    # Scene 15: Comment HUNT CTA
    {"time": 110.0, "file": "sfx-kit/sounds/whooshes/whoosh-medium-soft.wav", "vol": 0.35},
    {"time": 112.0, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.40},
    {"time": 112.5, "file": "sfx-kit/sounds/keyboard/keyboard-typing-steady-medium.wav", "vol": 0.40},

    # Scene 16: Final Outro Logo & Demo
    {"time": 116.0, "file": "sfx-kit/sounds/logo-stings/sting-warm-short.wav", "vol": 0.45},
    {"time": 118.5, "file": "sfx-kit/sounds/writing-and-drawing/writing-highlighter.wav", "vol": 0.40},
    {"time": 119.0, "file": "sfx/pop.mp3", "vol": 0.35}
]

def build_sfx_mix():
    print(f"[SFX] Preparing {len(CUES)} sound design cues...")

    # We will generate a python audio script using ffmpeg filter_complex
    # Format inputs:
    # input 0: voiceover.mp3
    # inputs 1..N: each cue sound file
    inputs = ['-i', 'brand-beats-hunt/voiceover.mp3']
    filter_chains = []
    mix_labels = ['[0:a]']

    for idx, c in enumerate(CUES, start=1):
        fpath = c['file']
        if fpath.startswith('sfx/'):
            fpath = os.path.join('brand-beats-hunt', fpath)
        fpath = os.path.abspath(fpath)
        if not os.path.exists(fpath):
            raise FileNotFoundError(f"Missing sound file: {fpath}")
        delay_ms = int(c['time'] * 1000)
        vol = c['vol']
        inputs.extend(['-i', fpath])
        filter_chains.append(f"[{idx}:a]volume={vol},adelay={delay_ms}|{delay_ms}[a{idx}]")
        mix_labels.append(f"[a{idx}]")

    num_inputs = len(mix_labels)
    # amix all streams together without duration reduction
    filter_complex = ";".join(filter_chains) + f";{''.join(mix_labels)}amix=inputs={num_inputs}:duration=first:dropout_transition=2[outa]"

    cmd = [
        'ffmpeg', '-y',
        '-v', 'error',
        *inputs,
        '-filter_complex', filter_complex,
        '-map', '[outa]',
        '-c:a', 'aac',
        '-b:a', '192k',
        'mixed_audio.aac'
    ]

    print("[SFX] Mixing audio track with FFmpeg...")
    subprocess.run(cmd, check=True)
    print("[SFX] Mixed audio created: mixed_audio.aac")

    # Now remux with Brand_Beats_OS_Customer_Hunt.mp4 video stream!
    final_out = "Brand_Beats_OS_Customer_Hunt_SFX.mp4"
    remux_cmd = [
        'ffmpeg', '-y',
        '-v', 'error',
        '-i', 'Brand_Beats_OS_Customer_Hunt.mp4',
        '-i', 'mixed_audio.aac',
        '-map', '0:v',
        '-map', '1:a',
        '-c:v', 'copy',
        '-c:a', 'copy',
        final_out
    ]
    print(f"[SFX] Muxing final video: {final_out}...")
    subprocess.run(remux_cmd, check=True)
    print(f"[SFX] SUCCESS! Final video with SFX: {final_out}")

    if os.path.exists("mixed_audio.aac"):
        os.remove("mixed_audio.aac")

if __name__ == '__main__':
    build_sfx_mix()
