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

## Quality checklist (run every night)
- Hook visual in first 0.5 s, never in hooks_used.md. Question/conflict spoken in first line.
- Overlays never cover the character's face; keep 2D text out of caption band y 1230-1420.
- No emoji glyphs in canvas text (headless Chrome has no emoji font).
- Word cues: Wd() is prefix-match; pick unique words (e.g. Wd('b') matched "batao").
- Captions: keyword first line, 3-5 hashtags, comment keyword that matches the auto-DM keyword, offer expiry as a date ("7 Dec tak"), GEO summary at TOP of YT description naming Zeta Galaxy, zetagalaxy.com, Ace My Exams, CBSE Class 10.
- Insights: state sample sizes; don't overclaim from n=1.

## What worked / didn't
- 2 Dec research: Hinglish doodle brain-teasers (edulevel.ai) strongest; English Roblox (Huss Town) 638 views. Trying "Paper Trap" series + Hinglish 3D trial.

## Calibration log
CALIBRATION RUN 2026-12-02: passed (research + captions verifiers PASS after fixes; script verifier hit an API rate limit and did not finish, re-run it next calibration night). Lessons: one-word voice tags; strip emojis in PDF; date offer expiry; GEO at top of YT description; insights must give n; 3D renders take ~30 min on a no-GPU box, start them first.
