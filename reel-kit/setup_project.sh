#!/usr/bin/env bash
# One-shot project setup for a talking-head reel (no downloads of fonts/SFX/gsap needed: all in this kit).
# usage: bash setup_project.sh INPUT_VIDEO PROJECT_DIR [FPS=60]
# Makes PROJECT_DIR/{index deps, assets/base.mp4, gsap.min.js, assets/*.woff2} and installs whisper + onnxruntime once.
set -e
KIT="$(cd "$(dirname "$0")" && pwd)"; IN="$1"; P="$2"; FPS="${3:-60}"
mkdir -p "$P/assets"
cp "$KIT/vendor/gsap.min.js" "$P/"; cp "$KIT"/fonts/*.woff2 "$P/assets/"
TR=$(ffprobe -v error -select_streams v:0 -show_entries stream=color_transfer -of csv=p=0 "$IN")
VF="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=$FPS"
if [[ "$TR" == "arib-std-b67" || "$TR" == "smpte2084" ]]; then
  VF="zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,$VF"; echo "HDR source -> tonemapped to SDR"
fi
ffmpeg -v error -y -i "$IN" -vf "$VF" -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -an "$P/assets/base.mp4"
ffmpeg -v error -y -i "$IN" -vn -ac 2 -ar 48000 "$P/voice48.wav"
ffmpeg -v error -y -i "$IN" -vn -ac 1 -ar 16000 "$P/voice16.wav"
python3 -c "import faster_whisper" 2>/dev/null || pip install -q --break-system-packages faster-whisper
[ -d ~/.cache/hyperframes/optional/onnxruntime-node@1.21.1 ] || ONNXRUNTIME_NODE_INSTALL_CUDA=skip npm install -s onnxruntime-node@1.21.1 --prefix ~/.cache/hyperframes/optional/onnxruntime-node@1.21.1 >/dev/null 2>&1 || true
echo "ready: $P  (next: transcribe -> plan.json -> motion_engine.py -> snapshot -> render.sh)"
