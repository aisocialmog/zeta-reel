# Social Mog Reel Kit (motion engine v2)

Everything a talking-head reel edit needs, so no session has to re-download fonts, SFX or libraries.
Used by the `premium-reel-editor` skill.

| Folder | What |
|---|---|
| `engine/motion_engine.py` | plan.json -> HyperFrames `index.html` + `cues.json` (3D card camera, side swaps, light streams/leaks, kinetic Anton captions, text-behind-subject, counters, data pages, glass banners, paper card, native motion blur) |
| `engine/mix_sfx.py` | voice untouched + SFX from cues (+ optional ducked music) |
| `engine/transcribe.py` | faster-whisper medium word timings (`hi`, VAD on); re-run on tail windows if it drops words |
| `sfx_premium/` | 20 ElevenLabs premium SFX (use first) |
| `sfx/` | 17 SFX synthesized from scratch (fallback; `sfxgen.py` regenerates them) |
| `icons/` | Gemini-generated 3D icons with transparent backgrounds |
| `fonts/` | Poppins 600/800 (as inter600/inter800), Caveat 700 (script), Anton, Instrument Serif italic (serif_it) (all OFL) |
| `vendor/gsap.min.js` | GSAP 3.12.5 |
| `setup_project.sh` | input video -> ready project folder |
| `render.sh` | render + mix + mux |
| `examples/` | approved plans (v2 = `abhay_3reasons_v2_plan.json`) |
| `legacy/` | the v1 engine + scripts from the class10 skill |

Quick start:
```bash
git clone -b reel-kit --depth 1 https://github.com/aisocialmog/zeta-reel /tmp/zr && KIT=/tmp/zr/reel-kit
bash $KIT/setup_project.sh input.mov proj
python3 $KIT/engine/transcribe.py proj/voice16.wav proj/words.json hi
# write proj/plan.json (see examples/), then:
python3 $KIT/engine/motion_engine.py proj/plan.json proj
(cd proj && npx hyperframes snapshot -o snaps --at 0.3,4,8,...)
bash $KIT/render.sh $PWD/proj $PWD/proj/voice48.wav $PWD/final.mp4
```
