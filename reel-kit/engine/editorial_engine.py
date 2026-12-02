#!/usr/bin/env python3
"""Social Mog EDITORIAL ENGINE v4.1 — restrained, editorial talking-head reels for HyperFrames.
usage: python3 editorial_engine.py plan.json project_dir   ->  index.html + cues.json

System (from the Gemini Pro critique + GitHub anti-slop rulebook, Dec 2026):
  * Speaker full-bleed >= 75% of runtime. Never shrink him into a card.
  * Colour: ink-on-dark #F7F6F2, paper #F3F1EC, obsidian #0C0C0E, ink-on-paper #111113, label #8E8E93,
    ONE accent #FF3B30 (one word/metric per beat). No yellow, no brown, no glow, no gradients-as-decoration.
  * Type: Instrument Serif (display + italic keywords), Hanken Grotesk 600 (captions), JetBrains Mono 500 caps (labels).
  * Karaoke captions: group appears with words at 38%, the active word 100% (scale 1.00->1.04 in 110 ms), spoken 72%.
  * Easing: in cubic-bezier(.16,1,.3,1) ("arrive"), out cubic-bezier(.7,0,.3,1) ("leave"); no bounce/overshoot.
  * Transitions (3 only): hard punch-cut on stressed words; 220 ms paper/obsidian shutter wipe (16 px directional blur)
    into every object plate; 2.5D Z-push for REASON 01/02/03.
  * Objects: photoreal generated stills, 3-plane parallax drift, one light sweep, real contact shadow.
  * Big numerals BEHIND the speaker (cut-out) for the hook and the loop ending.
"""
import json, sys, os, math, re
P = json.load(open(sys.argv[1])); OUT = sys.argv[2]
C = dict(ink='#F7F6F2', paper='#F3F1EC', obs='#0C0C0E', pink='#111113', label='#8E8E93', accent='#FF3B30'); C.update(P.get('colors', {}))
DUR = P['duration']; JS = []; HTML = []; STG = []; CUES = []
R = lambda x: round(float(x), 3)
def js(s): JS.append(s)
def cue(n, t, db=-20, al='start'): CUES.append([n, R(t), db, al])

# ---------- camera ----------
amp = P.get('handheld', 1.0)
if amp:
    for k in range(0, int(DUR * 15)):
        t = k / 15
        x = amp * (2.0 * math.sin(t * 1.7) + 1.0 * math.sin(t * 3.9 + 1.3) + 0.45 * math.sin(t * 7.3 + 0.4))
        y = amp * (1.6 * math.sin(t * 1.3 + 2.1) + 0.8 * math.sin(t * 4.4 + 0.7) + 0.35 * math.sin(t * 8.1))
        r = amp * (0.09 * math.sin(t * 1.1 + 0.5) + 0.04 * math.sin(t * 3.3))
        js(f'tl.set("#rig",{{x:{x:.2f},y:{y:.2f},rotation:{r:.3f}}},{t:.3f});')
for t, d, a, b in P.get('pushes', []):
    js(f'tl.fromTo("#push",{{scale:{a}}},{{scale:{b},duration:{d},ease:"none",immediateRender:false}},{R(t)});')
for t, z in P.get('punchcuts', []):
    js(f'tl.set("#punch",{{scale:{z}}},{R(t)});')

# ---------- numerals behind the speaker ----------
for i, B in enumerate(P.get('behind', [])):
    t0, t1 = B['in'], B['out']
    txt = B['text']; m = re.match(r'^(\d+)(.*)$', txt)
    chars = (f'<span class="mk"><span class="ch num">{m.group(1)}</span></span>' + ''.join(f'<span class="mk"><span class="ch">{c}</span></span>' for c in m.group(2))) if m else ''.join(f'<span class="mk"><span class="ch">{c}</span></span>' for c in txt)
    lab = f'<div class="lab" id="bl{i}">{B["label"]}</div>' if B.get('label') else ''
    STG.append(f'<div class="bh" id="bh{i}" style="top:{B.get("top",140)}px;left:{B.get("x",0)}px;text-align:{B.get("align","center")}">{lab}<div class="bn" id="bn{i}" style="font-size:{B.get("size",520)}px">{chars}</div></div>')
    if B.get('cutout'):
        STG.append(f'<div class="pw" id="pw{i}"><video id="pv{i}" class="v clip" src="{B["cutout"]}" muted playsinline data-start="{B["cut_start"]}" data-media-start="0" data-duration="{B["cut_len"]}" data-track-index="{3+i}"></video></div>')
        js(f'tl.set("#pw{i}",{{opacity:0}},0);tl.set("#pw{i}",{{opacity:1}},{R(max(B["cut_start"], t0-0.05))});tl.set("#pw{i}",{{opacity:0}},{R(min(t1+0.3, B["cut_start"]+B["cut_len"]-0.02))});')
    js(f'tl.set("#bh{i}",{{opacity:1}},{R(t0)});tl.fromTo("#bn{i} .ch",{{yPercent:104}},{{yPercent:0,duration:0.5,ease:"arrive",stagger:0.017,immediateRender:false}},{R(t0)});')
    if B.get('label'): js(f'tl.fromTo("#bl{i}",{{opacity:0}},{{opacity:1,duration:0.14,ease:"arrive",immediateRender:false}},{R(t0+0.1)});')
    if B.get('count') and m:
        js(f'(function(){{const o={{v:0}};tl.fromTo(o,{{v:{B.get("count_from",0)}}},{{v:{B["count"]},duration:{B.get("count_dur",0.7)},ease:"arrive",immediateRender:false,onUpdate:()=>document.querySelectorAll("#bn{i} .num").forEach(e=>e.textContent=Math.round(o.v))}},{R(t0)});}})();')
    if t1 < DUR - 0.05:
        js(f'tl.to("#bn{i} .ch",{{yPercent:-104,duration:0.22,ease:"leave",stagger:0.012}},{R(t1)});tl.set("#bh{i}",{{opacity:0}},{R(t1+0.3)});')
    cue('thump', t0, -21)

# ---------- karaoke captions ----------
for i, G in enumerate(P.get('captions', [])):
    t, e = G['t'], G['e']; y = G.get('y', 1130); onp = G.get('onpaper', False)
    inner = ''
    for j, (txt, st, wt) in enumerate(G['words']):
        inner += f'<span class="w {st}" id="c{i}w{j}">{txt}</span> '
    HTML.append(f'<div class="cap{" onp" if onp else ""}" id="cp{i}" style="top:{y}px">{inner.strip()}</div>')
    js(f'tl.set("#cp{i}",{{visibility:"visible",opacity:1}},{R(t)});tl.fromTo("#cp{i} .w",{{opacity:0,y:8}},{{opacity:0.5,y:0,duration:0.14,ease:"arrive",stagger:0.03,immediateRender:false}},{R(t)});')
    n = len(G['words'])
    for j, (txt, st, wt) in enumerate(G['words']):
        wt = max(wt, t)
        js(f'tl.to("#c{i}w{j}",{{opacity:1,scale:1.04,duration:0.11,ease:"arrive"}},{R(wt)});')
        nxt = G['words'][j+1][2] if j + 1 < n else None
        if nxt: js(f'tl.to("#c{i}w{j}",{{opacity:0.72,scale:1,duration:0.12,ease:"leave"}},{R(max(nxt, wt+0.12))});')
        else: js(f'tl.to("#c{i}w{j}",{{scale:1,duration:0.12,ease:"leave"}},{R(wt+0.12)});')
    js(f'tl.to("#cp{i}",{{opacity:0,duration:0.08,ease:"leave"}},{R(e-0.08)});tl.set("#cp{i}",{{visibility:"hidden"}},{R(e)});')

# ---------- marker strokes on footage ----------
def stroke_path(kind, w, h):
    if kind == 'circle':
        return f'M{w*0.55},{h*0.05} C{w*0.96},{h*0.03} {w*0.99},{h*0.62} {w*0.6},{h*0.95} C{w*0.28},{h*1.03} {w*0.01},{h*0.78} {w*0.03},{h*0.45} C{w*0.05},{h*0.14} {w*0.4},{h*0.0} {w*0.8},{h*0.14}'
    if kind == 'check':
        return f'M{w*0.05},{h*0.55} L{w*0.38},{h*0.92} L{w*0.95},{h*0.08}'
    return f'M{w*0.03},{h*0.6} C{w*0.3},{h*0.42} {w*0.62},{h*0.72} {w*0.97},{h*0.48}'
for i, M in enumerate(P.get('marks', [])):
    w, h = M['w'], M['h']
    HTML.append(f'<svg class="mkr" id="mr{i}" style="left:{M["x"]}px;top:{M["y"]}px;width:{w}px;height:{h}px;z-index:{M.get("z",15)}" viewBox="0 0 {w} {h}"><path d="{stroke_path(M.get("kind","underline"),w,h)}" fill="none" stroke="{M.get("color",C["accent"])}" stroke-width="{M.get("sw",6)}" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100 120" stroke-dashoffset="110"/></svg>')
    js(f'tl.set("#mr{i}",{{opacity:1}},{R(M["t"])});tl.to("#mr{i} path",{{strokeDashoffset:0,duration:{M.get("draw",0.3)},ease:"leave"}},{R(M["t"])});tl.to("#mr{i}",{{opacity:0,duration:0.08}},{R(M["out"])});')
    cue('marker', M['t'], -24)

# ---------- chapter Z-push ----------
for i, Ch in enumerate(P.get('chapters', [])):
    t, o = Ch['t'], Ch['out']; ry = Ch.get('rotY', -4)
    HTML.append(f'<div class="chap" id="ch{i}"><div class="cl">{Ch.get("label","REASON")}</div><i class="hair"></i><div class="cn">{Ch["num"]}</div>{"<div class=ct>"+Ch["title"]+"</div>" if Ch.get("title") else ""}</div>')
    js(f'tl.to("#zp",{{scale:0.95,rotationY:{ry},z:-60,filter:"brightness(0.6)",duration:0.32,ease:"arrive"}},{R(t)});')
    js(f'tl.set("#ch{i}",{{visibility:"visible"}},{R(t+0.06)});tl.fromTo("#ch{i} .hair",{{scaleX:0}},{{scaleX:1,duration:0.32,ease:"arrive",immediateRender:false}},{R(t+0.06)});')
    js(f'tl.fromTo(["#ch{i} .cl","#ch{i} .cn","#ch{i} .ct"],{{opacity:0,y:10}},{{opacity:1,y:0,duration:0.26,ease:"arrive",stagger:0.06,immediateRender:false}},{R(t+0.1)});')
    js(f'tl.set("#ch{i}",{{visibility:"hidden"}},{R(o)});tl.set("#zp",{{scale:1,rotationY:0,z:0,filter:"brightness(1)"}},{R(o)});')
    cue('click', t, -21); cue('click', o, -27)

# ---------- light streams (max 2) ----------
for i, (s, e) in enumerate(P.get('streams', [])):
    HTML.append(f'<div class="beam" id="bm{i}"></div>')
    js(f'tl.fromTo("#bm{i}",{{x:-900,opacity:0}},{{x:1300,opacity:1,duration:{R(e-s)},ease:"none",immediateRender:false}},{R(s)});tl.set("#bm{i}",{{opacity:0}},{R(e)});')

# ---------- object plates ----------
for i, Pl in enumerate(P.get('plates', [])):
    s, e = Pl['start'], Pl['end']; pid = f'pl{i}'; dark = Pl.get('tone', 'paper') == 'obsidian'
    bgc, ink = (C['obs'], C['ink']) if dark else (C['paper'], C['pink'])
    bgc = Pl.get('bg', bgc)
    objs = ''
    for j, O in enumerate(Pl.get('objects', [])):
        objs += (f'<div class="obj" id="{pid}o{j}" style="left:{O["x"]}px;top:{O["y"]}px;width:{O["w"]}px">'
                 + (f'<div class="csh" style="background:radial-gradient(closest-side,{"rgba(0,0,0,.65)" if dark else "rgba(12,12,14,.32)"},transparent)"></div>' if O.get('shadow') else '')
                 + f'<img src="{O["src"]}" style="{"-webkit-mask-image:radial-gradient(closest-side,#000 78%,transparent 100%);mask-image:radial-gradient(closest-side,#000 78%,transparent 100%)" if O.get("feather",True) else ""}"/></div>')
    texts = ''
    for j, T in enumerate(Pl.get('texts', [])):
        texts += f'<div class="pt {T.get("cls","")}" id="{pid}t{j}" style="left:{T.get("x",80)}px;top:{T["y"]}px;width:{T.get("w",920)}px;text-align:{T.get("align","left")};color:{ink};{T.get("style","")}">{T["html"]}</div>'
    marks = ''
    for j, M in enumerate(Pl.get('marks', [])):
        w, h = M['w'], M['h']
        marks += f'<svg class="pmk" style="left:{M["x"]}px;top:{M["y"]}px;width:{w}px;height:{h}px" viewBox="0 0 {w} {h}"><path id="{pid}m{j}" d="{stroke_path(M.get("kind","underline"),w,h)}" fill="none" stroke="{M.get("color",C["accent"])}" stroke-width="{M.get("sw",7)}" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100 120" stroke-dashoffset="110"/></svg>'
    fib = '<div class="fib"></div>' if Pl.get('fibre') else ''
    HTML.append(f'<div class="plate {"dark" if dark else "light"}" id="{pid}" style="background:{bgc}"><div class="pbg" id="{pid}bg">{fib}</div>{objs}{texts}{marks}<i class="sweep" id="{pid}sw"></i></div>'
                f'<div class="shutter" id="{pid}sh" style="background:{bgc}"></div>')
    # IN: 220 ms shutter wipe right->left with directional blur, plate revealed behind it
    js(f'tl.fromTo("#{pid}sh",{{x:1180,filter:"blur(16px)",visibility:"visible"}},{{x:0,filter:"blur(0px)",duration:0.22,ease:"arrive",immediateRender:false}},{R(s-0.22)});')
    js(f'tl.set("#{pid}",{{visibility:"visible"}},{R(s)});tl.set("#{pid}sh",{{visibility:"hidden"}},{R(s)});')
    cue('paper', s - 0.22, -21)
    # plate bg drifts opposite to objects (3-plane parallax)
    js(f'tl.fromTo("#{pid}bg",{{x:6,scale:1.06}},{{x:-6,scale:1.06,duration:{R(e-s)},ease:"none",immediateRender:false}},{R(s)});')
    for j, O in enumerate(Pl.get('objects', [])):
        ot = O.get('t', s + 0.05)
        js(f'tl.fromTo("#{pid}o{j}",{{opacity:0,y:30,scale:0.96}},{{opacity:1,y:0,scale:1,duration:0.26,ease:"arrive",immediateRender:false}},{R(ot)});')
        js(f'tl.fromTo("#{pid}o{j} img",{{x:-{O.get("drift",24)}}},{{x:{O.get("drift",24)},duration:{R(e-ot)},ease:"none",immediateRender:false}},{R(ot)});')
        if O.get('shadow'): js(f'tl.fromTo("#{pid}o{j} .csh",{{scale:0.96}},{{scale:1.02,duration:{R(e-ot)},ease:"none",immediateRender:false}},{R(ot)});')
        if O.get('push'):  # [t, scale] slow push into a detail
            js(f'tl.to("#{pid}o{j}",{{scale:{O["push"][1]},duration:0.26,ease:"arrive"}},{R(O["push"][0])});'); cue('thump', O['push'][0], -22)
    js(f'tl.fromTo("#{pid}sw",{{x:-300,opacity:0}},{{x:1380,opacity:1,duration:0.65,ease:"none",immediateRender:false}},{R(Pl.get("sweep", s+0.35))});tl.set("#{pid}sw",{{opacity:0}},{R(Pl.get("sweep", s+0.35)+0.66)});')
    for j, T in enumerate(Pl.get('texts', [])):
        tt = T.get('t', s + 0.1)
        if T.get('anim', 'mask') == 'mask':
            js(f'tl.set("#{pid}t{j} .ln",{{yPercent:135}},0);')
            js(f'tl.fromTo("#{pid}t{j} .ln",{{yPercent:135}},{{yPercent:0,duration:0.42,ease:"arrive",stagger:0.06,immediateRender:false}},{R(tt)});')
        else:
            js(f'tl.set("#{pid}t{j}",{{opacity:0}},0);')
            js(f'tl.fromTo("#{pid}t{j}",{{opacity:0,y:8}},{{opacity:1,y:0,duration:0.14,ease:"arrive",immediateRender:false}},{R(tt)});')
        if T.get('count'):
            a, b = T['count']
            js(f'(function(){{const o={{v:{a}}};tl.fromTo(o,{{v:{a}}},{{v:{b},duration:{T.get("count_dur",0.9)},ease:"arrive",immediateRender:false,onUpdate:()=>document.querySelectorAll("#{pid}t{j} .num").forEach(e=>e.textContent=String(Math.round(o.v)).padStart({T.get("pad",1)},"0"))}},{R(tt)});}})();')
        if T.get('sfx'): cue(T['sfx'], tt, T.get('db', -22))
    for j, M in enumerate(Pl.get('marks', [])):
        js(f'tl.to("#{pid}m{j}",{{strokeDashoffset:0,duration:{M.get("draw",0.3)},ease:"leave"}},{R(M["t"])});'); cue('marker', M['t'], -23)
    # OUT: hard cut back to the speaker on the word (plus punch-cut defined in plan)
    js(f'tl.set("#{pid}",{{visibility:"hidden"}},{R(e)});')

js(f'for(let g=0;g<{int(DUR*24)};g++)tl.set("#grain",{{backgroundPosition:((g*173)%512)+"px "+((g*311)%512)+"px"}},g/24);')
js(P.get('extra_js', ''))
for c in P.get('extra_cues', []): cue(*c)

css = f'''@font-face{{font-family:HG;src:url(assets/hg600.woff2);font-weight:600}}@font-face{{font-family:HG;src:url(assets/hg500.woff2);font-weight:500}}
@font-face{{font-family:IS;src:url(assets/is400.woff2)}}@font-face{{font-family:IS;src:url(assets/is400i.woff2);font-style:italic}}
@font-face{{font-family:MONO;src:url(assets/mono500.woff2)}}
*{{margin:0;padding:0;box-sizing:border-box}}html,body{{width:1080px;height:1920px;overflow:hidden;background:#000}}
#root{{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:HG;color:{C["ink"]};perspective:1200px}}
#zp,#rig,#push,#punch,#stage{{position:absolute;inset:0;transform-origin:540px 760px}} #zp{{transform-style:preserve-3d}}
video.v{{position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover}}
.shade{{position:absolute;inset:0;z-index:4;background:linear-gradient(180deg,rgba(12,12,14,0) 46%,rgba(12,12,14,.66) 57%,rgba(12,12,14,.74) 70%,rgba(12,12,14,.6) 100%)}}
.bh{{position:absolute;left:0;width:1080px;text-align:center;opacity:0;z-index:2}}
.lab{{font:500 24px MONO;letter-spacing:.12em;text-transform:uppercase;color:{C["ink"]};opacity:.85;margin-bottom:6px}}
.bn{{font-family:IS;line-height:.84;letter-spacing:-.04em;color:{C["ink"]};white-space:nowrap}}
.mk{{display:inline-block;overflow:hidden;vertical-align:top}} .ch{{display:inline-block}}
.pw{{position:absolute;inset:0;z-index:3}}
.cap{{position:absolute;left:80px;width:850px;text-align:center;z-index:14;visibility:hidden;font:600 56px/1.15 HG;letter-spacing:-.02em;color:{C["ink"]};text-shadow:0 1px 2px rgba(12,12,14,.5)}}
.cap .w{{display:inline-block;opacity:0;transform-origin:50% 70%}}
.cap .it{{font:italic 400 76px/1 IS;letter-spacing:-.01em}} .cap .acc{{color:{C["accent"]}}}
.mkr{{position:absolute;opacity:0;overflow:visible}}
.chap{{position:absolute;left:0;top:150px;width:1080px;text-align:center;z-index:16;visibility:hidden}}
.chap .cl{{font:500 24px MONO;letter-spacing:.12em;color:{C["ink"]}}} .chap .hair{{display:block;width:180px;height:1px;margin:16px auto 10px;background:rgba(247,246,242,.6)}}
.chap .cn{{font:italic 400 120px/1 IS;letter-spacing:-.02em}} .chap .ct{{font:500 24px MONO;letter-spacing:.12em;text-transform:uppercase;color:{C["label"]};margin-top:14px}}
.beam{{position:absolute;left:0;top:300px;width:140px;height:1700px;z-index:12;opacity:0;transform:rotate(-28deg);mix-blend-mode:screen;background:linear-gradient(90deg,transparent,rgba(255,107,91,.14),transparent);filter:blur(48px)}}
.plate{{position:absolute;inset:0;z-index:20;visibility:hidden;overflow:hidden}}
.pbg{{position:absolute;inset:-40px}} .fib{{position:absolute;inset:0;background:url(assets/paper.png);opacity:.5;mix-blend-mode:multiply}}
.obj{{position:absolute}} .obj img{{position:relative;width:100%;display:block}}
.csh{{position:absolute;left:8%;right:8%;bottom:-4%;height:16%;filter:blur(26px);transform:translateY(22px)}}
.pt{{position:absolute}} .pt .m{{display:block;overflow:hidden;padding:0 .1em .26em 0;margin-bottom:-.2em}} .pt .ln{{display:block}}
.lbl{{font:500 24px MONO;letter-spacing:.12em;text-transform:uppercase;opacity:.75}}
.disp{{font:400 136px/.95 IS;letter-spacing:-.03em}} .disp em{{font-style:italic;color:{C["accent"]}}} .plate.light .disp em,.plate.light .huge em{{color:{C.get("accent_on_paper",C["accent"])}}}
.huge{{font:400 300px/.85 IS;letter-spacing:-.04em}} .huge em{{font-style:italic;color:{C["accent"]}}}
.body{{font:500 38px/1.2 HG;letter-spacing:-.01em}}
.pmk{{position:absolute;overflow:visible}}
.sweep{{position:absolute;left:0;top:-200px;width:180px;height:2400px;transform:rotate(-25deg);opacity:0;mix-blend-mode:screen;background:linear-gradient(90deg,transparent,rgba(255,255,255,.18),transparent);filter:blur(24px)}}
.shutter{{position:absolute;inset:0;z-index:21;visibility:hidden}}
#grain{{position:absolute;inset:0;z-index:40;pointer-events:none;opacity:.07;mix-blend-mode:overlay;background:url(assets/grain.png)}}
'''
mb = ' data-motion-blur="on"' if P.get('motion_blur', True) else ''
html = f'''<!doctype html><html lang="en" data-resolution="portrait"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1080, height=1920"/>
<script src="gsap.min.js"></script><script src="CustomEase.min.js"></script><style>{css}{P.get('extra_css','')}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{DUR}" data-width="1080" data-height="1920"{mb}>
<div id="zp"><div id="rig"><div id="push"><div id="punch"><div id="stage"><video id="vbg" class="v clip" src="{P.get('base','assets/base_graded.mp4')}" muted playsinline data-start="0" data-media-start="0" data-duration="{DUR}" data-track-index="0"></video>{''.join(STG)}<div class="shade"></div></div></div></div></div></div>
{''.join(HTML)}<div id="grain"></div>{P.get('extra_html','')}
</div>
<script>
window.__timelines=window.__timelines||{{}};
gsap.registerPlugin(CustomEase);CustomEase.create("arrive","0.16,1,0.3,1");CustomEase.create("leave","0.7,0,0.3,1");
const tl=gsap.timeline({{paused:true}});
{chr(10).join(JS)}
tl.set({{}},{{}},{DUR});
window.__timelines["main"]=tl;tl.seek(0);
</script></body></html>'''
open(os.path.join(OUT, 'index.html'), 'w').write(html)
json.dump(sorted(CUES, key=lambda c: c[1]), open(os.path.join(OUT, 'cues.json'), 'w'))
print('built v4.1: captions', len(P.get('captions', [])), 'plates', len(P.get('plates', [])), 'chapters', len(P.get('chapters', [])), 'cues', len(CUES))
