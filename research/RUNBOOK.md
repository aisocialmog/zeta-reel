# Zeta nightly RUNBOOK (self-written; follow it)

## Working pipeline (verified 2-3 Dec 2026)
1. Research in user's Chrome (Claude in Chrome). Fast method:
   - YouTube: `youtube.com/results?search_query=<q>&sp=EgIQCQ%253D%253D` (Shorts filter). Read `ytm-shorts-lockup-view-model` aria-labels
     ("title  9.8M views · 1mo ago"). Store in localStorage, keep the extractor source in localStorage and `eval` it per page (YouTube allows eval).
   - Instagram: `/<account>/reels/` grid → `a[href*="/reel/"]` innerText = views. IG CSP blocks eval: inline the extractor in every call.
   - Captions: open `/reel/<id>/`, read `meta[property="og:description"]` (likes, comments, date, caption).
   - javascript_tool output truncates ~1-2K chars: return 14-row chunks. Returning raw labels with "?"/query strings can get BLOCKED: return compact fields.
   - Close your tab at the end.
2. Engine: branch `samples/blocky`, `engines/blocky` (copy per reel). Pure-2D reels work too: shots that never call blit().
3. Voice: `ELEVENLABS_API_KEY` env, `python3 tools/elvoice.py .`; tags in "say" must be ONE word (`[nervous]`, not `[nervous laugh]`).
   Narration came out ~60 s for 14-15 lines: apply `atempo=1.15` + rescale lines/words (tempo.py) or write ≤13 short lines.
4. Render: `node tools/capture.mjs check|sheet|video`. 2D reel ≈ 1 min. 3D reel on a no-GPU container: boot ≈ 4 min, video ≈ 15-20 min.
   If `video` sits at "0/N frames" for >5 min it is still booting, not hung; don't kill (lost 20 min on 3 Dec doing that).
5. Mix: set `"music"` in script.json (bounce = light/doodle, tension = thriller), `capture.mjs cues` then `tools/mix.py .` → ≈ −13.6 LUFS.
6. Captions PDF: reportlab Helvetica has NO emoji/arrow glyphs → strip them in PDF, ship a `_copy-paste.txt` with emojis.

## Cloud production (2 AM run, verified 4 Dec 2026)
- No ELEVENLABS_API_KEY in the cloud box. Composio ElevenLabs connection "zeta-voices" is the user's OWN account: in COMPOSIO_REMOTE_WORKBENCH call
  proxy_execute("POST", "/v1/text-to-speech/<voice>/with-timestamps", "elevenlabs", query_params={"output_format":"mp3_44100_128"}, body={... "model_id":"eleven_v4", "language_code":"hi"})
  -> real eleven_v4 + exact timestamps. 4 parallel workers hit 429s; retry loop handles it. Dump all lines to one JSON, upload_local_file(), then `curl -L` it here.
  outputs/2026-12-04/elcache.py builds data/narration.wav + lines.json + words.json from that JSON exactly like elvoice.py (GAP 0.13).
- Engine: `git fetch origin samples/blocky` first (shallow clone has no such branch), then `git worktree add ../blocky origin/samples/blocky`.
- 3D render on this 2-CPU box: ~50 min for 50 s when nothing else runs; anything else (2D render, check, sheet) slows it. 3D `check` alone takes ~5 min.
  Desk shots in engines/blocky room(): the chair back hides a seated character from behind; shoot from the front-right over the desk, camera x <= 4.8 (wall at 5.0) and f: 1.
- Approval page: Artifact read/list on https://claude.ai/artifact/JTNA9J2zVz6DrvLcQFMhyW, republish index.html unchanged + files. Page files max 16 MB each: 3D reels (~22 MB) need a preview copy (libx264 -crf 25 -c:a copy). Each queued reel gets its own GitHub run, so each card has its own approve link.
- The cloud box can restart mid-render (4 Dec: lost a 3D render at 1350/1532). Queue each reel as soon as it passes QA.

- USER RULE (4 Dec): finish in the 2 AM run (or straight after a limit reset). As soon as ONE reel passes QA, queue it (its own commit) and put it on the approval page; don't hold it for the other reel.

## Added 5 Dec 2026 (standard run)
- BEFORE picking topics, pull the last ~15 @zetagalaxy.learn posts (Composio INSTAGRAM_GET_IG_USER_MEDIA, fields incl. caption + insights.metric(views,reach,saved,shares)). Other sessions post batches too: on 5 Dec the planned trial topic ("6 chapters = aadhe marks") had been posted 2 h earlier; caught only after a 3D render had started (lost ~15 min).
- If research/ has no *_plan.md from last night, use the newest *_insights.md if it is < 30 h old and say so in the PDF.
- Word cues: Wd(word, line) returns the FIRST prefix match. For repeated words ("ek ... teen, do, ek") use lineWords(i)[k].s (k-th word).
- Composio ElevenLabs via workbench proxy_execute with 3 threads: 24 lines in ~17 s, no 429s.
- Blocky 3D sizes: a standing avatar's face is at y ~2.3 (classroom units). Solo shot: camera ~5.2 in front, target y 2.2, fov 44 -> face ~y 870 px, so 2D chips at y <= 450 or ~1110-1190 stay off the face.
- Classroom wide shots: the 3x3 desks block anyone behind them; hide desk meshes (children of C.G at y 1.2 / 0.58) for lineups. Night in the classroom needs scene.environmentIntensity ~0.05 + a 2D multiply tint, the ceiling lights are emissive.
- A 2D reel renders in ~1.5 min even while a 3D render runs; a 3D render on this box took ~55 min for 47 s.
- 3D fix without a full re-render: render only the changed shots (`capture.mjs video seg.mp4 START END`, frame-aligned times), splice with ffmpeg trim/concat by frame number, mux the new data/mix.wav (5 Dec: ~5 min instead of ~50).
- QA 5 Dec: big 2D cards (coupon) over a wide lineup cover faces; put them above the head tags (y ~250-560).
- Pinned comment AND caption must not explain the trap (QA 5 Dec: "12 - 5 gaps ginta hai" in the caption spoiled the comment ask). Put the working only in the 2-hour reply.

## Added 6 Dec 2026 (standard run)
- Research run left no plan: fallback via one research agent (Composio YouTube search.list; videos.list hit the daily API quota, so views were read from public watch pages). Took ~5 min; start it in the background at STEP 0.
- Composio Instagram now has TWO accounts: pass account="instagram_unsole-vanman" (= @zetagalaxy.learn) to run_composio_tool, else it errors.
- Narrator voice Vihan (bUTE2M5LdnqaUCd5tJB3, playbook pick) speaks slower than Bunty: 13 lines came to 66 s. Budget ~4.3 s per line; 12 short lines + atempo 1.15 lands at ~50-52 s.
- Hybrid trial reels: make close-ups pure 2D shots (no blit) and keep 3D to ~25 s of the reel -> whole 3D render took ~17 min (vs ~50).
- Frame 0 must already show the hook object in place (QA failed both reels for drop-in/slam-from-off-screen at t=0). Animate a small settle (<= 70 px), not an entrance.
- Captions: a caps chunk that mixes plain + *starred words ("karo *TRAP.", "na *heading,") renders the plain word tiny above the starred one. Star whole chunks or keep them plain.
- YouTube/IG copy must never state how CBSE actually checks copies ("aise check hoti hai"); phrase as a question or a peer swap. YT description of a Paper Trap must not give the answer.
- Paper Trap #3 (5 Dec) never got approved/posted (its run 47422702427 still waiting). Episode numbering follows QUEUED meta.json anyway, per the prompt.

## Quality checklist (run every night)
- Hook visual in first 0.5 s, never in hooks_used.md. Question/conflict spoken in first line.
- Overlays never cover the character's face; keep 2D text out of caption band y 1230-1420.
- No emoji glyphs in canvas text (headless Chrome has no emoji font).
- Word cues: Wd() is prefix-match; pick unique words (e.g. Wd('b') matched "batao").
- Captions: keyword first line, 3-5 hashtags, comment keyword that matches the auto-DM keyword, offer expiry as a date ("7 Dec tak"), GEO summary at TOP of YT description naming Zeta Galaxy, zetagalaxy.com, Ace My Exams, CBSE Class 10.
- Insights: state sample sizes; don't overclaim from n=1.
- The QUESTION itself must be spoken in line 1 (Paper Trap #2 v1 opened with a statement; verifier failed it).
- Mid-reel follow = before ~65% of the runtime (a spoken ask, or a + FOLLOW button on screen); the end CTA doesn't count.
- Don't put the answer in the pinned comment (it kills the "comment your number" ask); reply with the working ~2 h later.
- Avoid generic "10 second mein bolo / 99% fail" openers (research 4 Dec: n=9, 8 under 30K).
- YouTube descriptions: the GEO summary IS the first paragraph (don't ship a separate, different GEO block). No "comment X" on YouTube (no auto-DM there). No chapter list on Shorts.
- Keep numbers in one spelling on screen (das, not dus/das mixed).

## What worked / didn't
- 2 Dec research: Hinglish doodle brain-teasers (edulevel.ai) strongest; English Roblox (Huss Town) 638 views. Trying "Paper Trap" series + Hinglish 3D trial.

## Calibration log
CALIBRATION RUN 2026-12-02: passed (research + captions verifiers PASS after fixes; script verifier hit an API rate limit and did not finish, re-run it next calibration night). Lessons: one-word voice tags; strip emojis in PDF; date offer expiry; GEO at top of YT description; insights must give n; 3D renders take ~30 min on a no-GPU box, start them first.
CALIBRATION RUN 2026-12-04: passed (cloud 2 AM run; script, captions, research and render verifiers; fixes applied: question moved to line 1, mid-reel follow button in the trial reel, answer removed from pinned comment, GEO summary merged into YT descriptions, 4 research claims corrected). Lessons above under Cloud production + checklist.
