#!/usr/bin/env sh
# Copies the shared fonts and SFX Kit sounds into Remotion's public/ folder.
# Put your voiceover at public/vo.mp3 before rendering.
cd "$(dirname "$0")"
mkdir -p public/fonts public/sfx
cp ../assets/fonts/* public/fonts/
cp ../assets/sfx-kit/*.wav public/sfx/
echo "public/ ready. Add public/vo.mp3, then: npm install && npm run studio"
