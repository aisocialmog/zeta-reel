# Anti-slop kit for talking-head reels (GitHub research)

## (i) Repos cloned (all shallow, in /home/claude/ext/)
| Path | Licence | Value |
|---|---|---|
| hyperframes/skills/hyperframes/references/{motion,spec,captions,look,sound,film}.md | Apache-2.0 | **Most useful source.** Frame-measured motion doctrine, BANNED-defaults list, caption grouping and safe-zone numbers, SFX rules. |
| skill/ (emilkowalski/skill) | MIT | Emil Kowalski's animation standards: strong custom beziers, never scale(0), blur-masked crossfades, stagger values. |
| impeccable/ (pbakaus) | Apache-2.0 | Duration bands, the `cubic-bezier(0.16,1,0.3,1)` arrival curve, tracking floor, "exit faster than entrance". |
| DeSlop/ (nate-zz) | MIT | Catalogue of slop tells: glow, glass, gradient text, an accent used everywhere, icon-in-tinted-box, emoji icons, fade-up on everything. |
| taste-skill/ (Leonxlnx) | MIT | Web-page taste skill. Its main rule here: picture every headline promise with a real image, never a generic one. Mostly web-specific. |
| hance/ (Orva-Studio) | FSL-1.1 (reference use) | Film-look numbers: the `presets/*.hlook` files hold halation, grain, bloom, vignette and shake values per film stock. The halation shader adds a headroom-limited ring, so large bright areas are not flattened. |
| glsl-film-grain/ (mattdesl) | MIT | 3D-noise WebGL film grain (moves more naturally than hash noise) if you want grain in-page. |
| GSAP 3.15.1 (npm) | free "no charge" licence, commercial OK | SplitText, CustomEase, CustomWiggle, MotionPath and Physics2D are all included now. |

GSAP UMD builds are in /home/claude/work/gsapnew/node_modules/gsap/dist/: `gsap.min.js`, `SplitText.min.js`, `CustomEase.min.js`, `CustomWiggle.min.js`, `CustomBounce.min.js`, `MotionPathPlugin.min.js`, `Physics2DPlugin.min.js`. The project still pins gsap ^3.12.5, so copy these in.

## (ii) Anti-slop rulebook: talking-head reels, ranked

**A. Restraint (these matter most)**
1. **One art direction, one medium.** Choose one medium (for example printed paper cut-outs with ink, under red practical light) and drop everything else: 3D cards, grid floors, light streaks, glass, clay icons, cursors, HUD. HF spec.md says to build the look from the rules of one medium, not from a palette.
2. **BANNED** unless the footage itself motivates it: a dark void or perspective grid, glow, bloom, neon, lens flares, orbs, floating particles, purple/blue or mesh gradients, glass cards, gradient text, emoji icons, icon-in-tinted-box, three cards in a row, a corner logo, corner brackets or HUD, and fade-and-slide-up on every element (HF spec.md and DeSlop visual.md).
3. **One hero move per shot.** Secondary moves travel 50–70% as far and start 100–200 ms later. Everything else holds still.
4. **Something new every 2–4 s.** Any single treatment goes stale after about 6 s. Each B-roll card has its information on screen within 2.5 s and then holds, so a paused frame reads as a finished poster.
5. **Every graphic illustrates the spoken word and lands on it.** Text appears on the word that says it, never ahead of it. A graphic that only decorates gets cut.
6. **Use 3–5 transition kinds in the whole reel, each with an on-screen cause.** At most a third of the seams are hard cuts. Never crossfade between worlds.
7. **Accent ration:** one accent colour, on one word per shot, and that word must carry meaning. At 5% opacity the accent dies in H.264, so use 15–25% for atmosphere and full saturation on the focal word.

**B. Easing and timing (numbers)**
8. **Ease by role, never `power2.out` 0.5 s on everything.**
   - Arrival: `expo.out` / `power4.out`, or CSS `cubic-bezier(0.16,1,0.3,1)`.
   - On-screen move or colour flood: `power2.inOut`, or `cubic-bezier(0.77,0,0.175,1)`.
   - Exit or zoom-through: `power3.in`.
   - Linear only for constant speed.
   - Current index.html uses expo.out 63× and power3.out 33×. Diversify by role.
9. **Durations:**
   - Fast move: 0.3–0.6 s.
   - Focal entrance: 0.5–0.8 s.
   - State change: 0.15–0.3 s.
   - Exits are 40–50% shorter than entrances. Arrive slow, leave clean.
10. **Overlap:** the next element starts when the previous one is 30–50% done.
11. **Stagger:** letters 1 frame apart (16 ms at 60 fps), words 60–120 ms, list items 40–80 ms. Cap the total stagger at about 400 ms.
12. **Springs:** damping 0.7–0.85 reads premium. Use `back.out(1.2–1.4)` at most, on position and scale only, never on opacity or colour. Bounce only on objects with physical character, never on text or UI.
13. **A landed title is dead still.** No breathing, floating, pulsing or slow creeping scale. Motion moves on to the next element or the camera.
14. **Never `scale(0)`.** Enter from 0.9–0.97 with opacity 0, or from `blur(6–8px)`.
15. **Read time:** 0.5 s + 0.3 s per word. A 1–2 word chapter line can hold 0.4 s. The last line holds at least 2 s.
16. **Hits:** a move meant to land on an audio hit starts 40–190 ms early. The hit itself is a 0 ms `tl.set`, because easing a hit kills it. A reaction trails by 0–45 ms.
17. **Hold 0.3–0.75 s before a payoff** (for example the 95% reveal), then play it at normal speed.

**C. Typography**
18. **Two faces, maximum.**
    - One display face, set tight: −1 to −3% tracking, never below −4%.
    - One text face for small captions: +1 to +2% tracking for light text on dark.
    - Inter, Space Grotesk, Instrument Serif, Geist and JetBrains Mono are where generated design lands. If you use one, make it a choice, not the whole identity.
    - Centred Anton everywhere is the current tell.
19. **Scale contrast:** hero words fill 60–90% of the frame width. Quiet lines sit at 2.5–4% of frame height (48–77 px at 1920). Titles sit at 4–9% of frame height (77–173 px). The minimum readable size is 28 px.
20. **Emphasis with a second voice**, as in `caption-editorial-emphasis`: the base line at 86 px weight 400, the emphasis word at about 2× size in a contrasting face or weight. Don't put bold on everything.
21. **Caption groups:** 2–3 words for high energy, 3–5 conversational. Break at a sentence end, at a pause of 150 ms or more, or at the word limit. One group on screen at a time. Exit in 0.12 s `power2.in`, then a hard `visibility:hidden` kill.
22. **Caption entrances to rotate between** (never the same one twice in a row):
    - per word: `blur(6px)` → 0 with opacity, 0.13 s each, 0.067 s apart, no translate;
    - grey → ink per word, 70–100 ms apart;
    - whole-line blur from 8 px → 0 in 0.13–0.2 s;
    - one slot-machine word rolling, about 0.1 s per roll.
23. **Caption placement (portrait):**
    - The caption's bottom edge stays at y ≤ 1248, at least 672 px above the frame bottom.
    - Captions stay inside the 80% title-safe box and never cover the face.
    - Use a full-width container with `text-align:center`, never `left:50%` with translate.
    - Use `overflow:visible`.
24. **Text over footage:**
    - Pick the blend from the brightness behind the text: under 60 use `screen`, 60–180 use `overlay`, over 180 use `normal`.
    - When text needs a scrim, size it to the text at 30–40% opacity. Never a full-width bar.
    - On the red wall (R≈240, G,B≈0), use bone or ivory `#F2EBDD`–`#FFF6E6` or near-black ink. Avoid pure white and avoid any red accent, which disappears.
25. **Text behind the speaker:** the word should be 30–55% covered by the head. Under 15% it floats; over 65% it is eaten.

**D. Camera, blur and depth (real, not faked)**
26. **Fast moves carry motion blur peaking at the fastest frame:** 6–12 px on text, 15–20 px full-frame, along the direction of motion only. In HyperFrames, set `data-motion-blur="on"` on the root (shutter 240° default, 360° strong), or use the `motion-blur` component (720°/−360° AE-matched supersampling).
27. **Whip transition:** 0.13–0.3 s smear. The incoming element lands blurred and sharpens in about 0.13 s. Cut at the fastest frame, with matched direction and speed on both sides: `power3.in` out, `power3.out` in.
28. **Punch-ins:** tween `scale`/`x`/`y` on a wrapper, never on the video element. A slow push runs 1.00 → 1.08 over a calm section. Hard punch-ins of 1.0 → 1.12–1.18 count as hard cuts inside a scene.
29. **Shake:** use the `camera-shake` component's measured profiles (`handheld-tele-mild` for the whole reel; `-strong` for 0.2–0.4 s on impacts only). Set `data-cs-z` on layers so they parallax.
30. **Dip cut:** the outgoing frame darkens about 40% for 3 frames before a hard cut, so the cut reads as intended.
31. **Rack focus or blur swap** for B-roll in and out: out = opacity 0 with 8 px blur in 0.13–0.2 s; in = blur → 0 in 0.13 s. Use `filter: blur(2px)` to mask imperfect crossfades. Keep blur under 20 px.

**E. Handmade (not AI) B-roll**
32. **Every generated illustration gets the same finishing pass:**
    - cut-out with a deckled edge (`feTurbulence baseFrequency=0.06 numOctaves=4` → `feDisplacementMap scale=12–16`);
    - paper fibre (`fractalNoise 0.75, 3 octaves`, greyscaled, `slope .7 / intercept .6`, multiplied at 25–40%);
    - a contact shadow `0 0.3vmin 0.8vmin rgb(20 16 10/18%)` plus a second soft shadow 0 18px 40px at 25%;
    - a ±1–4° tilt;
    - masking tape: 12.5vmin × 2.9vmin, `rgb(255 236 168/76%)`, rotated −8° / +7°.
33. **Stepped time on illustrations only:** quantise to 12 fps (`floor(t*12)/12`) with a 2-frame "boil" jitter of ±1 px or ±0.5°. Footage and captions stay at 60 fps. This contrast reads as hand-animated, not tweened.
34. **Hand-drawn marks:** draw strokes with `stroke-dashoffset`, using `pathLength=100`, `dasharray 100 120`, `offset 110`. Wobble each path by 1–2 px. One mark per beat (`marker-highlight`, `hw-underline`, `hw-callout-circle`).
35. **Halftone or riso** only as the medium's print texture, at one dot screen per reel. Never use it as a transition gimmick.
36. **Lighting match:** every pasted element gets a red rim or shadow tint from the room (`drop-shadow(0 12px 24px rgba(60,0,0,.45))`) plus the same grain as the footage. An ungraded sticker is the strongest AI tell.

**F. Sound**
37. **SFX only on a visible cause:** whoosh on cut or fast card, pop on a number or chip landing, paper rustle on a cut-out, one riser into impact for the payoff.
38. **Rotate 2–3 takes of every repeated sound.** The SFX peak lands 1 frame after the picture. Hits sit 3–6 dB over the bed, the bed at about 0.14 under the voice. Master to −14 LUFS, −1 dBTP.

**G. QA**
39. **After the first snapshot pass,** list every default the frames still use, add each to the reel's BANNED list, and fix them before anything else.
40. **Check the reel at phone width** with `npx hyperframes snapshot --range a,b --frames 8`. Use `.motion.json` assertions (`appearsBy`, `staysInFrame`) for anything time-critical.

## (iii) HyperFrames blocks and components to use
Install each with `cd /home/claude/work/proj && npx hyperframes add <name> --json`, which prints the files written and the mount snippet. Source lives in /home/claude/ext/hyperframes/registry/{components,blocks}/<name>/.

| Use | Name | What it actually does |
|---|---|---|
| Real blur | `motion-blur` (comp) | AE-style shutter supersampling. Add `data-hf-motion-blur` to any GSAP-animated element. Or set root `data-motion-blur="on" data-motion-blur-shutter="240"`. |
| Seam | `whip-pan-cut` (comp) | Full-frame lateral whip, scene A → B at matched velocity with capped directional blur, `power3.inOut`, 1.2 s block. |
| Hit word | `shutter-slam` (comp) | One word thrown through six beats under shutter blur. Use at most twice in the reel (REASON 1/2/3 cards). |
| Handheld | `camera-shake` (comp) | `cameraShake(tl,"#rig",{profile:"handheld-tele-mild",duration:45})`. Nine measured profiles; supports `data-cs-z` parallax layers. |
| Captions | `caption-editorial-emphasis`, `caption-weight-shift`, `caption-clip-wipe`, `per-word-crossfade` | Dual-face size contrast; weight shift between lines; a per-word clip-path wipe. Restyle the fonts. |
| Number | `count-up`, `number-wheel`, `slot-machine-roll`, `kinetic-type-swap` | For 45 days and 95%+. The count runs 1.2–1.6 s, then holds on the beat. |
| Marks | `marker-highlight`, `hw-underline`, `hw-callout-circle`, `strikethrough-replace` | Hand-drawn strokes drawn on cue. |
| Paper | `paper-collage-reveal`, `torn-paper-rip`, `freeze-frame-dressing` (block) | Torn scraps with deckle and fibre filters; a fibrous tear transition; paper, tape and flash dressing on a frozen or cut-out subject. |
| Handmade time | `stop-motion-cadence` (comp) | `floor(t*fps)/fps` driver with boil jitter and squash on hits. |
| Light | `editorial-flash-overlay` (block), `organic-light-leak-overlay` (block) | A finite warm-neutral flash for one camera-flash cut (the toppers beat). Use a leak only once. |
| Depth | `focus-rack` (comp), `rack-focus` (block), `camera-rig-depth-stack` | Blur, dim and parallax shift between two depth planes. |
| Finish | `grain-overlay`, `vignette` | Only if you skip the ffmpeg pass. Never use both. |
| Avoid here | aurora, mesh-gradient, godrays, lens-flare, glitch, hologram, liquid-glass, light-streak style blocks, `caption-neon-*`, `caption-emoji-pop`, `particle-*` | These are slop by the BANNED list. |

**GSAP snippets (3.15 UMD):**
```html
<script src="gsap.min.js"></script><script src="SplitText.min.js"></script><script src="CustomEase.min.js"></script>
<script>
gsap.registerPlugin(SplitText, CustomEase);
CustomEase.create("arrive", "0.16,1,0.3,1");        // impeccable / expo-like arrival
CustomEase.create("move",   "0.77,0,0.175,1");      // Emil strong in-out
CustomEase.create("leave",  "0.55,0,1,0.45");       // exit accel (≈power3.in)
const s = SplitText.create("#cap7", { type: "words,chars", mask: "words" }); // mask = clip-reveal lines
tl.from(s.words, { yPercent: 110, duration: 0.45, ease: "arrive", stagger: 0.08 }, t0);     // masked rise
tl.from(s.words, { filter: "blur(6px)", opacity: 0, duration: 0.13, stagger: 0.067 }, t1);   // blur-in variant
tl.to(s.words, { opacity: 0, filter: "blur(8px)", duration: 0.15, ease: "leave", stagger: 0.03 }, tEnd - 0.2);
</script>
```
SplitText runs in the page at build time. Call it before building the timeline, after the fonts have loaded (`document.fonts.ready`).

## (iv) ffmpeg grade for deep-red room, skin protected (tested)
The filter is saved at /home/claude/work/research/gradetest/grade_filter.txt, with a before/after image in `cmp.jpg`. Patch measurements, source → graded:
- face (161,127,86) → (155,131,87): hue is kept and the face is slightly cleaner;
- wall (240,0,1) → (211,8,8): the clipped red becomes a dense crimson;
- tee (197,221,178) → (191,218,171).

```
[0:v]format=gbrp,split=2[base][hl];
[hl]curves=all='0/0 0.78/0 0.94/0.6 1/1',gblur=sigma=22,colorchannelmixer=rr=1:gg=0.30:bb=0.12,format=gbrp[glow];
[base]curves=r='0/0.02 0.6/0.6 0.85/0.81 1/0.91':g='0/0.015 0.5/0.505 1/0.97':b='0/0.03 0.5/0.49 1/0.95',
selectivecolor=correction_method=relative:yellows='0 0 0.04 0':blacks='0.03 0 0 0.02',
eq=contrast=1.04:saturation=0.97:gamma=1.06,format=gbrp[graded];
[graded][glow]blend=all_mode=screen:all_opacity=0.12,
vignette=angle=PI/9,format=yuv420p,noise=c0s=5:c0f=t+u:c1s=1:c1f=t+u:c2s=1:c2f=t+u
```
- **What each part does:**
  - The red-channel shoulder (0.85→0.81, 1→0.91) brings back the clipped wall without touching skin, which sits at R≈0.63.
  - The warm-cyan toe (b 0→0.03) gives filmic blacks.
  - The halation is a highlight key at 0.78–0.94, a 22 px blur, tinted red-orange, screened at 12%. The 12% sits between hance's cinestill-50d (0.25 / r7) and 800T (0.7 / r14) presets, scaled down because the room is already red.
  - The grain is temporal, on luma only, at 5 (hance 50D ≈ ISO150: fine, soft).
- **Gotcha:** keep `format=gbrp` on both blend inputs. Without it, ffmpeg negotiates YUV and the screen blend skews skin toward magenta (measured G −14, B +11).
- **How to apply:** grade the plate *before* compositing, so the graphics sit on graded footage. Then add one shared grain pass over the final render (graphics included) so pasted elements match: `-vf noise=c0s=4:c0f=t+u`. Encode with `-c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p`. Speed is about 7.5 s of compute per footage second, so about 6 min for 45 s.
- **Tuning:**
  - If the face reads dark, raise `gamma` to 1.08.
  - For a stronger 800T bloom, set `all_opacity` to 0.2 and `sigma` to 30.
  - Never push saturation above 1.0 on this footage, because the wall is already clipped.
- **Optional:** `hance video.mp4 --preset cinestill-50d` gives a GPU film look (Linux x64 binary, ffmpeg needed). Its default camera-shake is 0.25, so set it to 0 if HyperFrames shake is already in use.
