#!/usr/bin/env bash
# Premium SFX set via ElevenLabs. Usage: ELEVENLABS_API_KEY=xxx bash gen_sfx.sh OUT_DIR
D=${1:-sfx}; mkdir -p "$D"; K="${ELEVENLABS_API_KEY:?set ELEVENLABS_API_KEY}"
gen(){ curl -s -m 90 -X POST https://api.elevenlabs.io/v1/sound-generation -H "xi-api-key: $K" -H "Content-Type: application/json" -d "{\"text\":\"$2\",\"duration_seconds\":$3,\"prompt_influence\":0.75}" -o "$D/$1.mp3" -w "$1 %{http_code}\n"; }
gen click "Very soft muted premium UI tap, felt texture, minimal, Apple-like, no reverb" 0.5
gen pop "Soft glassy premium UI pop, subtle and clean, minimal" 0.5
gen whoosh "Smooth airy cinematic whoosh, soft and premium, gentle transition" 0.9
gen whoosh2 "Subtle fast air swipe transition, soft, premium motion graphics" 0.6
gen swoosh "Soft smooth paper slide swoosh, gentle" 0.7
gen swoosh2 "Deep soft cinematic whoosh into a title reveal, premium, warm low end" 1.0
gen drop "Soft deep cinematic sub boom impact, short, clean, premium trailer" 1.2
gen ding "Elegant soft glass chime, premium, gentle" 1.0
gen tick "Minimal soft wooden tick, very subtle" 0.5
gen pen "Felt pen writing quickly on paper, soft" 1.2
gen flash "Subtle soft shimmer sparkle, premium" 0.8
gen riser "Smooth cinematic riser building tension, soft and premium, no harsh noise" 1.8
gen boom "Soft cinematic ending hit with warm tail, premium" 1.6
