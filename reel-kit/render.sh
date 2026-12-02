#!/usr/bin/env bash
# Render + SFX mix + mux. usage: bash render.sh PROJECT_DIR VOICE48.wav OUT.mp4 [sfx_gain_db=-10]
# Motion blur is native (data-motion-blur="on" on the composition root, written by motion_engine.py).
set -e
KIT="$(cd "$(dirname "$0")" && pwd)"; P="$1"; V="$2"; OUT="$3"; G="${4:--10}"
( cd "$P" && npx hyperframes render -o "$P/_video.mp4" --fps 30 -q standard --no-low-memory-mode -w 2 --quiet )
python3 "$KIT/engine/mix_sfx.py" "$V" "$KIT/sfx" "$P/cues.json" "$P/_mix.wav" --sfx-gain "$G"
ffmpeg -v error -y -i "$P/_video.mp4" -i "$P/_mix.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
