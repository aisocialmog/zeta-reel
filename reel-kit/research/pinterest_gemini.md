# Pinterest + Gemini research — Abhay Batch reel (premium redesign)

Date: 2026-12-02. Gemini chat: "Talking-Head Reel Redesign" (gemini.google.com/app/e298b357ef81ed6c). Model: "Auto" (the Pro/thinking modes were locked on this account, so we could not pick them). The first try with 4 mp4 uploads failed twice ("encountering an error"), so we sent frame grids (12 frames each) of the references instead.
Prompt sent = MASTER_BRIEF.md in full plus an attachment legend and a request in 3 parts (saved at /home/claude/work/research/gemini_prompt.txt).

## 1. Pinterest references (downloaded, 720w)
| file | pin | why it's premium |
|---|---|---|
| /home/claude/refs2/p1.mp4 (46 s) | https://in.pinterest.com/pin/1107604102130041715/ | "The Core Edit": documentary sit-down, tiny serif + caps micro-captions low in frame, one stat ("85%") in the top-left, lots of air |
| /home/claude/refs2/p2.mp4 (17 s) | https://in.pinterest.com/pin/1142999580450072622/ | editorial serif and sans pairs on warm grey, sculptural objects (clock, chess king, flowers), hairline lines and sparkle glyphs |
| /home/claude/refs2/p3.mp4 (49 s) | https://in.pinterest.com/pin/1086986060082291634/ | top-down tactile objects: stamps, paper, newspaper, hands, bold boxed type |
| /home/claude/refs2/p5.mp4 (35 s) | https://in.pinterest.com/pin/916130749207156595/ | documentary objects (TV, trophy, silhouette, newspaper with a highlighted line), mostly monochrome |
| /home/claude/refs2/p6.mp4 (27 s) | https://in.pinterest.com/pin/1086986060077186703/ | Apple-style product motion, HUD hairlines, REC viewfinder, chalkboard, folders |
| /home/claude/refs2/p7.mp4 (50 s) | https://in.pinterest.com/pin/730849845820418679/ | the closest match to our format: a talking head in a coloured-lit room, captions on the chest that mix sans words with serif italic |
| extra /home/claude/refs2/p4.mp4 (147 s) | https://in.pinterest.com/pin/906208756273634539/ | clean UI cards next to the speaker |
| extra /home/claude/refs2/p8.mp4 (12 s) | https://in.pinterest.com/pin/1145462486501768575/ | blue/white editorial collage (statue, brain, chess) |
Frame grids: /home/claude/work/research/upload/ref_p*.jpg. Compressed 540w copies: /home/claude/work/research/upload/p*.mp4.
Searches used: "premium talking head edit", "editorial motion graphics talking head reel", "documentary style talking head edit minimal", "apple style motion graphics reel".

## 2. Gemini critique (key points, verbatim where it matters)
- Overall: it called the edit "CapCut/After Effects Guru Starter-Pack syndrome", with 12 tropes stacked, no hierarchy and no art direction.
- 3D card + perspective grid + streaks: "the #1 cliché of faceless finance/dropshipping reels". The brown void (#1A120B) clashes with the crimson room, and shrinking the speaker to about 35% in the first 2 s kills eye contact.
- "3 REASONS": Anton with a per-letter blur fade, the subline is tiny and disconnected, and nothing shows *why* 95% is possible.
- Word captions sit at y≈960-1150, right on the collarbone, mic and the "20". Drop shadows, a muddy yellow (#EAB308) and script italics make them unreadable on the grey tee.
- "83%→95%" odometer in the top-left: it "looks like a betting-app ad".
- "REASON 01" mustard numerals sit over the chest. The yellow scribble circle is a 2022 trope. The blurred "DAY 1/15/30/45" corner numbers look like an AE preset.
- Book clipart and SaaS-style pill badges; KISSE/KYA/KAHAN SE in Anton has no metaphor; the 19%→80% bar chart with a 🎯 and tape is "peak AI faceless slop"; glassmorphism cards look "unstyled Figma"; the sticky note, 🏆 and especially the 🚀 "destroy credibility".

## 3. The system (Gemini's numbers, 1080x1920)
**Safe zones:** top 220, bottom 380, left 80, right 150 px → content box x 80-930, y 220-1540. Speaker full-bleed for ≥75% of the runtime. Eye-line at y≈640.
**Colour:** cutaway dark #0C0C0E · cutaway paper #F3F1EC · ink on dark/red #F7F6F2 (never pure #FFF) · ink on paper #111113 · labels #8E8E93 · ONE accent #FF3B30, used for 1 keyword or metric per beat · hairlines rgba(247,246,242,.22) 1px. Remove all yellow and brown.
**Type:** serif = Instrument Serif (paid alternative: Editorial New) · sans = Plus Jakarta Sans or Inter 500/600 (paid: Neue Montreal) · mono labels = JetBrains Mono.
| role | font | px | tracking | lh |
|---|---|---|---|---|
| hero stat / cutaway headline | Instrument Serif | 136 | -0.03em | 0.95 |
| chapter index 01/02/03 | Instrument Serif Italic | 96-120 | -0.02em | 1.0 |
| caption words | Plus Jakarta Sans 600 | 48 | -0.02em | 1.15 |
| caption keyword | Instrument Serif Italic | 58 | -0.01em | 1.05 |
| eyebrow label | JetBrains Mono 500 caps | 24 | +0.12em | 1.2 |
**Easing:** entrances cubic-bezier(0.16,1,0.3,1) · exits and wipes cubic-bezier(0.7,0,0.3,1) · constant drift scale 1.00→1.035 over 2500 ms linear. No bounce, no overshoot, no glow.
**Durations:** caption word 140 ms (opacity plus y 8→0 px, no blur, no pop) · object entrance 260 ms · full-frame wipe 220 ms with 12-18 px directional blur (180° shutter) · punch-ins are 0 ms hard cuts on the vocal downbeat (100 → 114/115 → 124%).
**Transitions (only 3):** (1) hard cut + scale punch on stressed words; (2) a paper (#F3F1EC) or obsidian (#0C0C0E) shutter wipe, 220 ms, used for every B-roll object; (3) a 2.5D Z-push used only at REASON 1/2/3: the speaker goes to 94-95% scale at brightness 0.55-0.65 for about 900 ms, a mono "REASON" + 180 px hairline + serif-italic "01" appear at y≈480, then snap back.
**Caption system (follow-up answer):** Gemini moved the baseline from y 1340 to **y 1130**, because the hands and mic sit at y 1200-1500. It adds a scrim gradient rgba(12,12,14,0) at y 1010 → .78 at y 1370. When a gesture enters y 1050-1250, the captions lift to y 980 (220 ms). Groups are 2-4 words, ≤22 chars per line, 2 lines max, and clear 120 ms after the last word (or on a cut). Word states: active #F7F6F2 at 100% with scale 1.00→1.04 over 110 ms, already spoken 72%, upcoming 38%. On paper the ink is #111113 at 100/68/34%. Max 1 serif-italic keyword per group, about 12 in the whole reel (95%, 45 days, ek jagah, kahan se, 20%, 80%, toppers, sufficient). Captions hide (80 ms) during the chapter markers and drop to y 1360 under the centred objects on cutaways.
**Client "must-haves", done with taste:** motion blur on at most 6 moves (14-18 px, 180°). Side swaps at most 2 (8.4 s, 39.0 s), ±1080 px, 240 ms, 16 px blur. 3D camera at most 3 times with perspective 1200 px: 4.6 s rotY 0→-4°, z 0→-60; 20.4 s rotY -4→+4°; 27.9 s rotX +6→0, rotY +5→-3, 320 ms. Light streams at most 2 (2.8-4.3 s behind the speaker on "95%", and 31-33.5 s): #FF6B5B, 140 px beam at -28°, peak opacity 0.14, screen blend, 48 px feather, 420 px/s linear (1500 ms).
**Animating the stills:** split each into 3 planes (shadow / object / plate), perspective 1000. Object z+40, ±24 px. Accent z+20, ±14. Plate z-30, scale 1.06, ±6 px moving the opposite way. Light sweep: 180 px bar at -25°, white 0→.18→0, screen, 24 px blur, x -300→1380 over 650 ms. Contact shadow y+18-28 px, blur 22-34, rgba(12,12,14,.32) on paper or rgba(0,0,0,.65) on dark, scaling .96→1.02.
**Sound:** voice untouched at -14 LUFS (peaks -1.5 dB). A dark sub-drone bed at -34 LUFS that drops out for about 0.4 s at 27.9 s before "20%/80%". Only 4 SFX at -20 to -24 LUFS: shutter/switch click (60 ms) on 01/02/03; paper slide/flip (180 ms) on paper wipes; 45 Hz sub thump (220 ms) on 95% / 45 days / 80%; marker stroke (150 ms) on highlights.

## 4. Second-by-second plan (Gemini, condensed)
- **0-1.6 hook (ship Gemini's hook #1):** speaker full-bleed at 108% from frame 1. A "95%+" editorial tag/marksheet snaps in at top-left (x 90, y 260, -3°) within 200-240 ms, with a crimson underline drawing on, the mono label "CLASS 10 BOARDS // TARGET", and a sub thump on "3 reasons". Captions: ye → *3 reasons* → tumhe Abhay Batch.
- 1.6-4.3: the card exits left (180 ms). Hard cut to 116% on "definitely". At 3.1 s, "95%+" in serif 110 px at the upper right with a hairline bracket, plus a shutter tick. Light stream #1.
- 4.6 REASON 01 (Z-push, rotY -4°, click) → 5.4-8.3 back to 100%, mono tag "STATUS // ZERO PREP" with an empty 1 px bar → 8.4-11.2 paper wipe/side swap to the **45-day calendar** on #F3F1EC at y 840, cards flipping 01→45 and landing on a crimson stamp + "45 Days." in serif 132 px #111113. Flip flutter 280 ms + thud.
- 11.4-16.4: **all-in-one flat-lay**. A mono index tag snaps onto each object as it is named (120 ms stagger: 01 LECTURES … 05 RESOURCES). At 14.3 s ("ek jagah") they slide into one box, then wipe back to the speaker at 112%. Five ticks + a box-close thud.
- 16.9-20.2: speaker at 112%. At 18.3 s an obsidian overlay (0.92) over the upper frame (y 260-820) shows the **tangled paths → one crimson line**, which straightens on "kahan se". Dial snap.
- 20.4 REASON 02 (Z-push, rotY +4°) → 21.3-24.8 tag "MODE // REVISION" with a full bar → 24.9-27.6 hard cut to 118%, badge "SYLLABUS 100%" with a checkmark drawn in 200 ms.
- 27.9-36.1: drone drops out, obsidian wipe, **80/20 cylinder** (rotX/rotY move). "20%" in crimson italic 140 → "80%" in white 140 at y 320. At 32.3 s, a 260 ms push 100→125% into the red wedge plus a light sweep. Light stream #2. 36.7 s hard cut to the speaker at 114%.
- 38.2 REASON 03 → 39.0-41.6 paper wipe/side swap to the **toppers' result dossier** (scores/names blurred 10-14 px, only "95%+" and the header legible) → 41.9-44.8 speaker at 116%. On "95%+", the hook card returns to the exact same x/y/angle while the scale eases 116→108% over 400 ms, so the loop is seamless.

## 5. Honesty and legal note
Gemini's first pass invented scores (95.6%, 97.4%, 96.8%). When asked, it agreed: **never show specific topper numbers or names**. Show only "95%+" as the target, generic subject rows with bars, and blurred cells. The "toppers used Abhay Batch" claim must stay the speaker's words, not a fabricated document.

## 6. Generated elements (Gemini image gen, one art direction)
All images are 1024x1024 PNG (Gemini's native output on this account). Each was captured from the page in two overlapping halves and stitched with a pixel-exact match (diff 0.0). The Gemini sparkle watermark in the bottom-right was painted over with the flat background colour. Raw halves: /home/claude/work/gen/raw/. Stitch script: /home/claude/work/gen/stitch.py. All prompts: /home/claude/work/gen/prompts.txt. Montage: /home/claude/work/research/sheets/gen_montage.jpg.
Shared art-direction suffix (sent with #1-2; #3-5 used a shorter "same matte editorial photography style" version because the long prompt hit a Gemini error once): *"Editorial industrial-design studio photograph, tactile matte paper / anodized metal / stone textures, single dramatic directional studio key light from upper left with soft realistic contact shadow, one object group perfectly centered with generous negative space, square 1:1, pure flat solid background, no gradient, no vignette, no props, no hands, no logos, no emoji, no glossy 3D clay. Palette #F3F1EC / #111113 / #FF3B30 accent."*
| file | bg | prompt (core) | use |
|---|---|---|---|
| /home/claude/work/gen/calendar_45.png | alabaster | matte charcoal aluminium flip desk calendar, cream cards with the serif "45", cards mid-flip, small crimson tab | 8.4-11.2 s. Animate the flying cards with y-drift and blur; overlay real flipping numerals if needed |
| /home/claude/work/gen/all_in_one.png | alabaster | top-down open black box: tablet with red play icon (lectures), cream notebook (notes), grid worksheet + pencil (practice), flashcards with a crimson band (revision), kraft folder (resources) | 11.4-16.4 s. Each object is a clean rectangle, so it is easy to mask and tag with 01-05 |
| /home/claude/work/gen/confusion_to_path.png | black | tangled white paper ribbons on the left resolving into one straight crimson ribbon | 18.3-20.2 s. Reveal the red ribbon with a left→right wipe on "kahan se" |
| /home/claude/work/gen/pareto_80_20.png | black | matte charcoal stone cylinder with a crimson wedge pulled out | 27.9-36.1 s. Note: the wedge reads nearer 1/8 than 20%, so either let the "20% / 80%" type carry the number or regenerate |
| /home/claude/work/gen/marksheet_95.png | black | cream deckle-edge result sheet, generic "SUBJECT A/B/C" rows with bars, serif "95%+" with a crimson underline, embossed seal | hook at 0.2 s and loop at 44 s (and can stand in for the toppers' visual at 39 s). It contains no fake scores or names |
Optional 6th (not generated): the toppers' dossier. Use marksheet_95 again, or a stack of 2-3 of them with blurred rows.

## 7. Synthesis: ranked checklist of changes
1. **Delete the trend stack:** the 3D card, grid floor, laser streaks, glass cards, scribble circle, blurred corner numbers, pill badges, bar chart, sticky note, all emoji (🎯🏆🚀), the odometer, every yellow and brown. This one step removes most of the "AI slop" feel.
2. **Keep the speaker full-bleed from frame 1** (108%) and for ≥75% of the runtime. Never shrink him into a card.
3. **One colour system:** #F7F6F2 ink, #0C0C0E / #F3F1EC cutaways, #FF3B30 for one accent per beat. The room already supplies the red.
4. **One type system:** Plus Jakarta Sans 600 at 48 px + Instrument Serif Italic at 58 px for ≤12 keywords + JetBrains Mono 24 px caps labels. No Anton, no strokes, no shadows, no glow.
5. **Move the captions off the chest:** baseline y 1130 with a scrim, lifting to y 980 during gestures, active/spoken/upcoming at 100/72/38%, 140 ms reveals.
6. **Replace decorative graphics with 5-6 object B-rolls** (calendar, flat-lay, tangle→line, 80/20 cylinder, result sheet, dossier), each entered with the same 220 ms paper/obsidian wipe and animated as 3-plane parallax + one light sweep + a contact shadow.
7. **Only 3 transition types.** Use the Z-push and 3D tilt only at REASON 01/02/03 and the 80/20 reveal. Side swaps ×2, light streams ×2, motion blur only on moves.
8. **Pick one easing pair** (0.16,1,0.3,1 in / 0.7,0,0.3,1 out) and drop bounce and overshoot everywhere.
9. **Hook:** "95%+" target card + sub thump within 200 ms; the same card returns at 44 s for the loop.
10. **Sound:** 4 SFX only, -20 to -24 LUFS, a -34 LUFS drone with one silence drop at 27.9 s, voice untouched at -14 LUFS.
11. **No fabricated numbers** on the result visuals.
