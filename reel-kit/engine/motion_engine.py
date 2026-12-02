#!/usr/bin/env python3
"""Social Mog MOTION ENGINE v2 — premium talking-head reel builder for HyperFrames.
usage: python3 motion_engine.py plan.json project_dir
Writes project_dir/index.html + project_dir/cues.json (SFX cue list for mix_sfx.py).

Look: 3D camera card moves (perspective, rotateY "moving angles"), side-swap layouts,
light streams + light leaks, kinetic Anton captions with blur-in (CSS motion blur),
text-behind-subject, counters, data pages, glass banners. Real motion blur comes from
rendering at 60 fps and folding to 30 fps with tmix (see render.sh).

Plan schema (all times in seconds of the final video):
{ "duration": 45.19, "palette": "nishant" | {accent,ink,paper,bg1,bg2},
  "base": "assets/base.mp4",
  "hook": {"type":"card3d","word":"3 REASONS","lead":"Abhay Batch join karne ke","snap":1.3},
  "behind": [{"text":"95%+","in":2.85,"out":3.5,"cutout":"assets/person.webm","cut_start":0,"cut_len":3.6,"count":95}],
  "captions": [{"s":5.44,"e":8.3,"small":"ab tak preparation","big":"ACHHI NAHI?","tb":6.6,
                "script":"ya kuch nahi padha","ts":7.64,"count":null}],
  "chapters": [{"t":4.58,"out":5.3,"label":"REASON","num":"01"}],
  "splits":  [{"start":11.4,"end":16.42,"side":"right","kicker":"EVERYTHING","title":"SAB EK JAGAH","title_t":11.6,
               "items":[["LECTURES",11.88],["NOTES",12.44]],"hl":["STRUCTURED WAY",15.96]}],
  "banners": [{"start":23.44,"end":27.62,"side":"left","kicker":"REASON 02","title":"BEST FOR REVISION",
               "title_t":24.2,"chips":[["PURA SYLLABUS COMPLETE",26.66,1]]}],
  "questions":[{"start":16.86,"end":20.3,"lead":"ye sochna nahi padega","words":[["KISSE?",18.34]],"strike":20.0}],
  "datapages":[{"start":28.1,"end":33.75,"title":"80/20 RULE","bars":[{"label":"TOPICS","value":20,"t":28.94}],"stamp":["FOCUS",32.74]}],
  "papers":  [{"start":39.12,"end":41.92,"text":"last year ke toppers","text2":"ne bhi use kiya","hl_t":40.12}],
  "punches": [[6.6,1.06]], "drift":1.1, "leaks":[4.5], "extra_css":"", "extra_html":"", "extra_js":"" }
"""
import json, sys, os

P = json.load(open(sys.argv[1])); OUT = sys.argv[2]
PALS = {
 'nishant': dict(accent='#3DDC5A', ink='#16234A', paper='#F6F4EE', bg1='#1b2a57', bg2='#070d22', soft='#D6E5F8'),
 'devesh':  dict(accent='#F5C542', ink='#191919', paper='#FFF9EB', bg1='#2a2717', bg2='#0b0b08', soft='#FBE9A7'),
 'pw':      dict(accent='#FFC83D', ink='#0A1638', paper='#FFF6DE', bg1='#13245a', bg2='#050b1f', soft='#FFF6DE'),
}
pal = P['palette'] if isinstance(P.get('palette'), dict) else PALS.get(P.get('palette', 'nishant'), PALS['nishant'])
AC, INK, PAPER, BG1, BG2 = pal['accent'], pal['ink'], pal['paper'], pal['bg1'], pal['bg2']
DUR = P['duration']; JS = []; HTML = []; CUES = []; STG = []
def cue(n, t, db=-20, al='start'): CUES.append([n, round(t, 3), db, al])
def js(s): JS.append(s)
R = lambda x: round(x, 3)

# backdrop windows (when the footage is not full-screen) -> streams run there
BD = []

# ---------------- camera helpers ----------------
def cam_to(t, d, ease, **kw):
    props = ','.join(f'{k}:{json.dumps(v)}' for k, v in kw.items())
    js(f'tl.to("#zw",{{{props},duration:{d},ease:"{ease}"}},{R(t)});')
FULL = dict(x=0, y=0, scale=1, rotationY=0, rotationX=0, rotation=0, clipPath="inset(0px round 0px)")

def streams(s, e, n=7):
    """luminous diagonal lines drifting across the backdrop between s and e (the 'moving streams')."""
    for i in range(n):
        st = s + (i * 0.37) % max(0.4, (e - s) * 0.6)
        d = 1.5 + (i % 3) * 0.45
        y0 = 300 + (i * 233) % 1400
        js(f'tl.set("#sl{i}",{{opacity:0.9}},{R(st)});tl.fromTo("#sl{i}",{{x:-700,y:{y0}}},{{x:1500,y:{y0-520},duration:{d},ease:"none",immediateRender:false}},{R(st)});'
           f'tl.to("#sl{i}",{{opacity:0,duration:0.2}},{R(min(st+d-0.2,e))});')

def backdrop(s, e):
    BD.append((s, e))
    js((f"tl.set(\"#bd\",{{opacity:1}},0);" if s<=0 else f"tl.to(\"#bd\",{{opacity:1,duration:0.25,ease:\"power2.out\"}},{R(s)});")+f'tl.to("#bd",{{opacity:0,duration:0.25}},{R(e-0.05)});')
    js(f'tl.fromTo("#floor",{{backgroundPosition:"0px 0px"}},{{backgroundPosition:"0px 360px",duration:{R(e-s)},ease:"none",immediateRender:false}},{R(s)});')
    streams(s, e)

def leak(t, kind='accent'):
    """light leak sweep: soft accent/white glow crossing the frame right->left (the 'current')."""
    js(f'tl.fromTo("#lk",{{opacity:0,x:700,rotation:-18}},{{opacity:0.85,x:0,duration:0.18,ease:"power2.out",immediateRender:false}},{R(t-0.12)});'
       f'tl.to("#lk",{{opacity:0,x:-800,duration:0.42,ease:"power2.in"}},{R(t+0.06)});')
    js(f'tl.fromTo("#sk",{{opacity:0,x:1300,y:1300,rotation:-30,scaleX:0.2}},{{opacity:1,x:-400,y:500,scaleX:1,duration:0.38,ease:"power3.inOut",immediateRender:false}},{R(t-0.2)});tl.set("#sk",{{opacity:0}},{R(t+0.2)});')
    cue('stream', t, -24, 'peak')

# ---------------- HOOK: 3D card swing + giant word ----------------
H = P.get('hook')
if H:
    snap = H.get('snap', 1.3)
    backdrop(0, snap + 0.25)
    HTML.append(f'<div id="hw"><div class="hl">{H.get("lead","")}</div><div class="hb">' +
                ''.join(f'<span>{c if c!=" " else "&nbsp;"}</span>' for c in H['word']) + '</div></div>')
    js('tl.set("#zw",{scale:0.56,rotationY:-28,rotationX:6,x:150,y:260,clipPath:"inset(0px round 64px)"},0);')
    js('tl.fromTo("#zw",{x:900,rotationY:-55,filter:"blur(18px)"},{x:150,rotationY:-28,filter:"blur(0px)",duration:0.55,ease:"expo.out",immediateRender:false},0);')
    js(f'tl.to("#zw",{{rotationY:-14,x:110,duration:{snap-0.55},ease:"sine.inOut"}},0.55);')
    js('tl.fromTo("#hw .hb span",{opacity:0,y:120,rotationX:-80,filter:"blur(12px)"},{opacity:1,y:0,rotationX:0,filter:"blur(0px)",duration:0.45,ease:"expo.out",stagger:0.04,immediateRender:false},0.05);')
    js('tl.fromTo("#hw .hl",{opacity:0,y:-30},{opacity:1,y:0,duration:0.35,ease:"expo.out",immediateRender:false},0.2);')
    js(f'tl.to("#hw",{{x:-1100,opacity:0,filter:"blur(16px)",duration:0.3,ease:"power3.in"}},{R(snap-0.05)});')
    cam_to(snap, 0.32, 'power3.inOut', **FULL)
    js(f'tl.fromTo("#stage",{{filter:"blur(10px)"}},{{filter:"blur(0px)",duration:0.3,ease:"power2.out",immediateRender:false}},{R(snap)});')
    cue('whoosh', 0.0, -18); cue('drop', 0.08, -19, 'peak'); cue('typing', 0.08, -26)
    cue('whoosh2', snap, -19, 'peak'); leak(snap + 0.15)

# ---------------- TEXT BEHIND SUBJECT ----------------
for i, B in enumerate(P.get('behind', [])):
    STG.append(f'<div class="bh" id="bh{i}"><span id="bhn{i}">{B["text"]}</span></div>')
    if B.get('cutout'):
        js(f'tl.set("#pw{i}",{{opacity:0}},0);tl.set("#pw{i}",{{opacity:1}},{R(max(B["cut_start"],B["in"]-0.05))});')
        STG.append(f'<div class="pw" id="pw{i}"><video id="pv{i}" class="v clip" src="{B["cutout"]}" muted playsinline data-start="{B["cut_start"]}" data-media-start="0" data-duration="{B["cut_len"]}" data-track-index="{3+i}"></video></div>')
    bi, bo = B['in'], B['out']
    js(f'tl.fromTo("#bh{i}",{{opacity:0,scale:1.9,filter:"blur(20px)"}},{{opacity:1,scale:1,filter:"blur(0px)",duration:0.32,ease:"power4.out",immediateRender:false}},{R(bi)});'
       f'tl.to("#bh{i}",{{scale:1.07,duration:{R(max(0.2,bo-bi-0.32))},ease:"none"}},{R(bi+0.32)});')
    if bo < DUR - 0.05: js(f'tl.to("#bh{i}",{{opacity:0,y:-60,filter:"blur(10px)",duration:0.18,ease:"power2.in"}},{R(bo)});')
    if B.get('count'):
        n = B['count']; suf = B['text'].replace(str(n), '')
        js(f'(function(){{const o={{v:0}},el=document.getElementById("bhn{i}");tl.fromTo(o,{{v:0}},{{v:{n},duration:0.7,ease:"power3.out",immediateRender:false,onUpdate:()=>el.textContent=Math.round(o.v)+"{suf}"}},{R(bi)});}})();')
    js(f'tl.to("#stage",{{scale:1.08,duration:0.3,ease:"power2.out"}},{R(bi)});')
    cue('riser', bi, -24, 'end'); cue('boom', bi, -18, 'peak'); cue('flash', bi + 0.05, -26); cue('counter', bi + 0.02, -26)

# ---------------- KINETIC CAPTIONS ----------------
for i, C in enumerate(P.get('captions', [])):
    s, e = C['s'], C['e']; tb = C.get('tb', s); ts = C.get('ts', s)
    h = f'<div class="cap" id="c{i}">'
    if C.get('small'): h += f'<div class="cs">{C["small"]}</div>'
    if C.get('big'):
        words = C['big'].split(' ')
        acc = C.get('accent_word', -1)
        h += '<div class="cb">' + ' '.join(f'<span class="w{" a" if j==acc else ""}">{w}</span>' for j, w in enumerate(words)) + '</div><i class="ul"></i>'
    if C.get('script'): h += f'<div class="cc">{C["script"]}</div>'
    HTML.append(h + '</div>')
    js(f'tl.set("#c{i}",{{opacity:1}},{R(s)});')
    if C.get('small'): js(f'tl.fromTo("#c{i} .cs",{{opacity:0,y:22,filter:"blur(8px)"}},{{opacity:1,y:0,filter:"blur(0px)",duration:0.28,ease:"expo.out",immediateRender:false}},{R(s)});')
    if C.get('big'):
        js(f'tl.fromTo("#c{i} .w",{{opacity:0,y:70,scale:1.35,filter:"blur(16px)",textShadow:"-14px 0 0 rgba(255,40,90,.85), 14px 0 0 rgba(40,200,255,.85)"}},{{opacity:1,y:0,scale:1,filter:"blur(0px)",textShadow:"0px 0 0 rgba(255,40,90,0), 0px 0 0 rgba(40,200,255,0)",duration:0.42,ease:"expo.out",stagger:0.07,immediateRender:false}},{R(tb)});')
        js(f'tl.fromTo("#c{i} .ul",{{scaleX:0}},{{scaleX:1,duration:0.4,ease:"expo.out",immediateRender:false}},{R(tb+0.12)});')
        cue('click', tb, -18); cue('whoosh2', tb - 0.04, -27, 'peak')
        if C.get('count'):
            n = C['count']; w0 = C['big'].split(' ')[0]; suf = w0.replace(str(n), '')
            js(f'(function(){{const o={{v:0}},el=document.querySelector("#c{i} .w");tl.fromTo(o,{{v:0}},{{v:{n},duration:0.6,ease:"power3.out",immediateRender:false,onUpdate:()=>el.textContent=Math.round(o.v)+"{suf}"}},{R(tb)});}})();')
            cue('counter', tb, -24); cue('ding', tb + 0.6, -26)
    if C.get('script'):
        js(f'tl.fromTo("#c{i} .cc",{{opacity:0,clipPath:"inset(0 100% 0 0)"}},{{opacity:1,clipPath:"inset(0 0% 0 0)",duration:0.42,ease:"power1.out",immediateRender:false}},{R(ts)});'); cue('pen', ts, -27)
    js(f'tl.to("#c{i}",{{opacity:0,y:-24,filter:"blur(8px)",duration:0.14,ease:"power2.in"}},{R(e-0.14)});')
    js(f'tl.to("#stage",{{scale:{C.get("zoom",[1.06,1.12][i%2])},duration:0.3,ease:"power2.out"}},{R(tb)});')

# ---------------- CHAPTER SWIPES ----------------
for i, C in enumerate(P.get('chapters', [])):
    t, o = C['t'], C['out']
    js(f'tl.set("#wp{i}",{{x:1500}},0);')
    HTML.append(f'<div class="wipe" id="wp{i}"></div><div class="chp" id="ch{i}"><div class="l">{C.get("label","REASON")}</div><div class="n">{C["num"]}</div></div>')
    # skewed accent panel sweeps right->left; footage gets shoved left with blur, comes back from the right
    js(f'tl.fromTo("#wp{i}",{{x:1500}},{{x:-1700,duration:0.62,ease:"power3.inOut",immediateRender:false}},{R(t-0.18)});')
    js(f'tl.to("#zw",{{x:-260,filter:"blur(14px)",duration:0.2,ease:"power3.in"}},{R(t-0.12)});tl.set("#zw",{{x:260}},{R(t+0.08)});tl.to("#zw",{{x:0,filter:"blur(0px)",duration:0.32,ease:"expo.out"}},{R(t+0.08)});')
    js(f'tl.fromTo("#ch{i}",{{opacity:0,x:420,filter:"blur(18px)"}},{{opacity:1,x:0,filter:"blur(0px)",duration:0.42,ease:"expo.out",immediateRender:false}},{R(t+0.06)});')
    js(f'tl.fromTo("#ch{i} .n",{{scale:1.5}},{{scale:1,duration:0.55,ease:"expo.out",immediateRender:false}},{R(t+0.06)});')
    js(f'tl.to("#ch{i}",{{opacity:0,x:-380,filter:"blur(14px)",duration:0.24,ease:"power3.in"}},{R(o)});')
    cue('swoosh2', t, -18, 'peak'); cue('snap', t + 0.08, -22); cue('whoosh2', o, -26)

# ---------------- SPLIT (side-swap list) ----------------
for i, S in enumerate(P.get('splits', [])):
    s, e = S['start'], S['end']; side = 1 if S.get('side', 'right') == 'right' else -1
    backdrop(s, e)
    items = ''.join(f'<div class="li" id="sp{i}i{j}"><b>{j+1:02d}</b>{it[0]}</div>' for j, it in enumerate(S['items']))
    hl = S.get('hl')
    HTML.append(f'<div class="sp" id="sp{i}" style="{"left:70px" if side>0 else "right:70px;text-align:right"}"><div class="k">{S.get("kicker","")}</div><div class="t">{S["title"]}</div><div class="lst">{items}</div>' +
                (f'<div class="hlc" id="sp{i}h">{hl[0]}</div>' if hl else '') + '</div>')
    cam_to(s, 0.6, 'power3.inOut', x=side*250, y=230, scale=0.56, rotationY=-16*side, rotationX=4, clipPath="inset(0px round 60px)")
    js(f'tl.to("#zw",{{rotationY:{-9*side},duration:{R(e-s-1.0)},ease:"sine.inOut"}},{R(s+0.6)});')
    js(f'tl.fromTo("#sp{i}",{{opacity:0,x:{-160*side}}},{{opacity:1,x:0,duration:0.5,ease:"expo.out",immediateRender:false}},{R(s+0.15)});')
    js(f'tl.fromTo("#sp{i} .t",{{opacity:0,y:40,filter:"blur(12px)"}},{{opacity:1,y:0,filter:"blur(0px)",duration:0.45,ease:"expo.out",immediateRender:false}},{R(S.get("title_t",s+0.3))});')
    for j, it in enumerate(S['items']):
        tt = max(it[1], s + 0.45)
        js(f'tl.fromTo("#sp{i}i{j}",{{opacity:0,x:{-90*side},filter:"blur(10px)"}},{{opacity:1,x:0,filter:"blur(0px)",duration:0.36,ease:"expo.out",immediateRender:false}},{R(tt)});')
        js(f'tl.fromTo("#sp{i}i{j} b",{{backgroundColor:"rgba(255,255,255,0.12)",color:"#ffffff"}},{{backgroundColor:"{AC}",color:"{INK}",duration:0.2,immediateRender:false}},{R(tt+0.12)});')
        cue('tick', tt, -19)
    if hl:
        js(f'tl.fromTo("#sp{i}h",{{opacity:0,scale:0.6,rotation:-6}},{{opacity:1,scale:1,rotation:-2,duration:0.45,ease:"back.out(1.6)",immediateRender:false}},{R(hl[1])});'); cue('ding', hl[1], -22); cue('pop', hl[1], -20)
    js(f'tl.to("#sp{i}",{{opacity:0,x:{-140*side},filter:"blur(12px)",duration:0.3,ease:"power3.in"}},{R(e-0.42)});')
    cam_to(e - 0.42, 0.5, 'power3.inOut', **FULL)
    cue('whoosh', s, -19); cue('swoosh', s + 0.18, -23); cue('whoosh2', e - 0.42, -21)

# ---------------- GLASS BANNERS with tilted card (side swaps) ----------------
for i, B in enumerate(P.get('banners', [])):
    s, e = B['start'], B['end']; side = 1 if B.get('side', 'left') == 'right' else -1
    backdrop(s, e)
    chips = ''.join(f'<span class="ch{" h" if h else ""}" id="bn{i}c{j}">{c}</span>' for j, (c, ct, h) in enumerate(B.get('chips', [])))
    HTML.append(f'<div class="bn" id="bn{i}"><div class="k">{B.get("kicker","")}</div><div class="t">{B["title"]}</div><div class="cl">{chips}</div><i class="sh"></i></div>')
    cam_to(s, 0.6, 'power3.inOut', x=side*120, y=380, scale=0.66, rotationY=-12*side, rotationX=6, clipPath="inset(0px round 58px)")
    js(f'tl.to("#zw",{{rotationY:{-5*side},x:{side*80},duration:{R(e-s-1.0)},ease:"sine.inOut"}},{R(s+0.6)});')
    js(f'tl.fromTo("#bn{i}",{{opacity:0,y:-90,rotationX:40,filter:"blur(14px)"}},{{opacity:1,y:0,rotationX:0,filter:"blur(0px)",duration:0.6,ease:"expo.out",immediateRender:false}},{R(s+0.18)});')
    js(f'tl.fromTo("#bn{i} .t",{{opacity:0,y:30}},{{opacity:1,y:0,duration:0.42,ease:"expo.out",immediateRender:false}},{R(max(B.get("title_t",s+0.3),s+0.3))});')
    js(f'tl.fromTo("#bn{i} .sh",{{x:-500}},{{x:1300,duration:0.9,ease:"power2.inOut",immediateRender:false}},{R(s+0.6)});')
    for j, (c, ct, h) in enumerate(B.get('chips', [])):
        ct = max(ct, s + 0.45)
        js(f'tl.fromTo("#bn{i}c{j}",{{opacity:0,y:20,scale:0.85,filter:"blur(8px)"}},{{opacity:1,y:0,scale:1,filter:"blur(0px)",duration:0.36,ease:"{"back.out(1.6)" if h else "expo.out"}",immediateRender:false}},{R(ct)});')
        cue('ding' if h else 'tick', ct, -22 if h else -19)
    js(f'tl.to("#bn{i}",{{opacity:0,y:-70,filter:"blur(12px)",duration:0.32,ease:"power3.in"}},{R(e-0.42)});')
    cam_to(e - 0.42, 0.5, 'power3.inOut', **FULL)
    cue('whoosh', s, -19); cue('swoosh', s + 0.18, -23); cue('click', max(B.get('title_t', s+0.3), s+0.3), -20); cue('whoosh2', e - 0.42, -21)

# ---------------- QUESTION STACK ----------------
for i, Q in enumerate(P.get('questions', [])):
    s, e = Q['start'], Q['end']
    ws = ''.join(f'<div class="qw" id="q{i}w{j}">{w}</div>' for j, (w, t) in enumerate(Q['words']))
    HTML.append(f'<div class="qs" id="q{i}"><div class="cs">{Q.get("lead","")}</div>{ws}<i class="qx" id="q{i}x"></i></div>')
    js(f'tl.set("#q{i}",{{opacity:1}},{R(s)});tl.fromTo("#q{i} .cs",{{opacity:0,y:20}},{{opacity:1,y:0,duration:0.3,ease:"expo.out",immediateRender:false}},{R(s)});')
    for j, (w, t) in enumerate(Q['words']):
        rot = [-4, 3, -2][j % 3]
        js(f'tl.fromTo("#q{i}w{j}",{{opacity:0,scale:1.8,rotation:{rot*3},filter:"blur(14px)"}},{{opacity:1,scale:1,rotation:{rot},filter:"blur(0px)",duration:0.3,ease:"expo.out",immediateRender:false}},{R(t)});')
        cue('pop', t, -19)
    if Q.get('strike'):
        js(f'tl.fromTo("#q{i}x",{{scaleX:0}},{{scaleX:1,duration:0.25,ease:"power3.out",immediateRender:false}},{R(Q["strike"])});tl.to("#q{i} .qw",{{opacity:0.35,duration:0.2}},{R(Q["strike"])});'); cue('swoosh', Q['strike'], -22)
    js(f'tl.to("#q{i}",{{opacity:0,y:-30,filter:"blur(10px)",duration:0.16,ease:"power2.in"}},{R(e-0.16)});')
    js(f'tl.to("#stage",{{scale:1.1,duration:{R(e-s)},ease:"sine.inOut"}},{R(s)});')

# ---------------- DATA PAGE (3D bars + counters) ----------------
for i, D in enumerate(P.get('datapages', [])):
    s, e = D['start'], D['end']
    backdrop(s, e)
    bars = ''
    for j, b in enumerate(D['bars']):
        bars += f'<div class="db" style="left:{150+j*440}px"><div class="dv" id="d{i}v{j}">0%</div><div class="dcol"><i id="d{i}b{j}" class="{"on" if j==len(D["bars"])-1 else ""}"></i></div><div class="dl">{b["label"]}</div></div>'
    st = D.get('stamp')
    HTML.append(f'<div class="dp" id="dp{i}"><div class="k">{D.get("kicker","THE RULE")}</div><div class="t">{D["title"]}</div><div class="stage3d">{bars}</div>' +
                (f'<div class="stamp" id="d{i}s">{st[0]}</div>' if st else '') + '</div>')
    cam_to(s, 0.5, 'power3.inOut', x=0, y=-560, scale=0.42, rotationY=0, rotationX=0, clipPath="inset(0px round 40px)")
    js(f'tl.to("#zw",{{opacity:0,y:-700,duration:0.35,ease:"power3.in"}},{R(s+0.35)});')
    js(f'tl.fromTo("#dp{i}",{{opacity:0,y:200,rotationX:30,filter:"blur(16px)"}},{{opacity:1,y:0,rotationX:0,filter:"blur(0px)",duration:0.6,ease:"expo.out",immediateRender:false}},{R(s+0.25)});')
    for j, b in enumerate(D['bars']):
        js(f'tl.fromTo("#d{i}b{j}",{{height:0}},{{height:{int(b["value"]*7.2)},duration:0.8,ease:"expo.out",immediateRender:false}},{R(b["t"])});')
        js(f'(function(){{const o={{v:0}},el=document.getElementById("d{i}v{j}");tl.fromTo(o,{{v:0}},{{v:{b["value"]},duration:0.8,ease:"expo.out",immediateRender:false,onUpdate:()=>el.textContent=Math.round(o.v)+"%"}},{R(b["t"])});}})();')
        js(f'tl.fromTo("#d{i}v{j}",{{opacity:0,y:30}},{{opacity:1,y:0,duration:0.3,ease:"expo.out",immediateRender:false}},{R(b["t"])});')
        cue('riser' if j == len(D['bars']) - 1 else 'swoosh', b['t'], -26, 'start'); cue('ding' if j == len(D['bars']) - 1 else 'tick', b['t'] + 0.55, -21)
    if st:
        js(f'tl.fromTo("#d{i}s",{{opacity:0,scale:2.4,rotation:-14}},{{opacity:1,scale:1,rotation:-8,duration:0.32,ease:"power4.out",immediateRender:false}},{R(st[1])});'); cue('drop', st[1], -18, 'peak')
    js(f'tl.to("#dp{i}",{{opacity:0,x:-700,filter:"blur(16px)",duration:0.32,ease:"power3.in"}},{R(e-0.36)});')
    js(f'tl.set("#zw",{{opacity:1,x:700,y:0,scale:1,rotationY:-30,clipPath:"inset(0px round 0px)"}},{R(e-0.3)});tl.to("#zw",{{x:0,rotationY:0,duration:0.45,ease:"expo.out"}},{R(e-0.3)});')
    cue('whoosh', s, -18); cue('whoosh2', e - 0.36, -20)

# ---------------- PAPER (handwritten proof card) ----------------
for i, Pp in enumerate(P.get('papers', [])):
    s, e = Pp['start'], Pp['end']
    backdrop(s, e)
    HTML.append(f'<div class="pp" id="pp{i}"><div class="pt" id="pp{i}t">{Pp["text"]}</div><div class="pt2" id="pp{i}t2">{Pp.get("text2","")}</div>'
                f'<svg class="hlsvg" viewBox="0 0 800 120"><path id="pp{i}u" d="M20,70 C220,40 460,92 640,52 C710,40 760,48 785,58" fill="none" stroke="{AC}" stroke-width="18" stroke-linecap="round" stroke-dasharray="900" stroke-dashoffset="900"/></svg></div>')
    cam_to(s, 0.55, 'power3.inOut', x=-230, y=520, scale=0.5, rotationY=18, rotationX=4, clipPath="inset(0px round 56px)")
    js(f'tl.fromTo("#pp{i}",{{opacity:0,x:900,rotationY:-35,rotation:6}},{{opacity:1,x:0,rotationY:-8,rotation:2,duration:0.6,ease:"expo.out",immediateRender:false}},{R(s+0.12)});')
    js(f'tl.to("#pp{i}",{{rotationY:4,duration:{R(e-s-0.9)},ease:"sine.inOut"}},{R(s+0.72)});')
    js(f'tl.fromTo("#pp{i}t",{{clipPath:"inset(0 100% 0 0)"}},{{clipPath:"inset(0 0% 0 0)",duration:0.7,ease:"power1.inOut",immediateRender:false}},{R(s+0.3)});')
    js(f'tl.fromTo("#pp{i}t2",{{clipPath:"inset(0 100% 0 0)"}},{{clipPath:"inset(0 0% 0 0)",duration:0.6,ease:"power1.inOut",immediateRender:false}},{R(s+1.0)});')
    js(f'tl.to("#pp{i}u",{{strokeDashoffset:0,duration:0.4,ease:"power2.out"}},{R(Pp.get("hl_t",s+0.9))});')
    js(f'tl.to("#pp{i}",{{opacity:0,x:-900,rotationY:30,duration:0.32,ease:"power3.in"}},{R(e-0.4)});')
    cam_to(e - 0.4, 0.5, 'power3.inOut', **FULL)
    cue('whoosh', s, -19); cue('pen', s + 0.3, -21); cue('pen', s + 1.0, -22); cue('swoosh', Pp.get('hl_t', s+0.9), -22); cue('whoosh2', e - 0.4, -21)


# ---------------- 3D ICONS (AI-generated PNG cut-outs) ----------------
for i, I in enumerate(P.get('icons', [])):
    t, o = I['t'], I.get('out', I['t'] + 2.5)
    HTML.append(f'<img class="ic" id="ic{i}" src="{I["src"]}" style="left:{I["x"]}px;top:{I["y"]}px;width:{I["w"]}px;z-index:{I.get("z",13)}"/>')
    rot = I.get('rot', -8)
    js(f'tl.fromTo("#ic{i}",{{opacity:0,scale:0.2,rotationY:-90,rotation:{rot-25},y:120,filter:"blur(14px)"}},{{opacity:1,scale:1,rotationY:0,rotation:{rot},y:0,filter:"blur(0px)",duration:0.6,ease:"expo.out",immediateRender:false}},{R(t)});')
    js(f'tl.to("#ic{i}",{{y:-26,rotation:{rot+5},duration:{R(max(0.3,o-t-0.6))},ease:"sine.inOut"}},{R(t+0.6)});')
    if o < DUR - 0.05: js(f'tl.to("#ic{i}",{{opacity:0,scale:0.5,x:{I.get("exit_x",-300)},rotation:{rot-30},filter:"blur(12px)",duration:0.3,ease:"power3.in"}},{R(o)});')
    cue(I.get('sfx', 'pop'), t, -18); cue('swoosh', t - 0.05, -24)

# ---------------- CHALK SCRIBBLES (hand-drawn circle / arrow / underline) ----------------
for i, S in enumerate(P.get('scribbles', [])):
    t, o = S['t'], S['out']; k = S.get('kind', 'circle'); w, h = S['w'], S['h']; col = S.get('color', '#ffffff')
    if k == 'circle':
        d = f'M{w*0.55},{h*0.06} C{w*0.95},{h*0.02} {w*1.0},{h*0.62} {w*0.62},{h*0.94} C{w*0.3},{h*1.04} {w*0.0},{h*0.8} {w*0.03},{h*0.45} C{w*0.06},{h*0.12} {w*0.42},{h*0.0} {w*0.78},{h*0.12}'
    elif k == 'arrow':
        d = f'M{w*0.02},{h*0.9} C{w*0.3},{h*0.85} {w*0.55},{h*0.6} {w*0.92},{h*0.12} M{w*0.7},{h*0.1} L{w*0.93},{h*0.1} L{w*0.9},{h*0.34}'
    else:
        d = f'M{w*0.02},{h*0.6} C{w*0.3},{h*0.3} {w*0.65},{h*0.8} {w*0.98},{h*0.4}'
    HTML.append(f'<svg class="scr" id="scr{i}" style="left:{S["x"]}px;top:{S["y"]}px;width:{w}px;height:{h}px;transform:rotate({S.get("rot",0)}deg)" viewBox="0 0 {w} {h}">'
                f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{S.get("sw",9)}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>')
    js(f'tl.set("#scr{i}",{{opacity:1}},{R(t)});tl.to("#scr{i} path",{{strokeDashoffset:0,duration:{S.get("draw",0.45)},ease:"power2.inOut"}},{R(t)});tl.to("#scr{i}",{{opacity:0,duration:0.15}},{R(o)});')
    cue('pen', t, -22)

# ---------------- FIGMA-STYLE SELECTION BOX + CURSOR CLICK ----------------
for i, S in enumerate(P.get('selects', [])):
    t, o = S['t'], S['out']
    HTML.append(f'<div class="sel" id="sel{i}" style="left:{S["x"]}px;top:{S["y"]}px;width:{S["w"]}px;height:{S["h"]}px"><i></i><i></i><i></i><i></i>'
                f'<span class="sll">{S.get("label","")}</span></div>'
                f'<svg class="cur" id="cur{i}" viewBox="0 0 40 40" style="left:{S["x"]+S["w"]-10}px;top:{S["y"]+S["h"]-10}px"><path d="M4,3 L34,17 L20,21 L14,35 Z" fill="#fff" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/></svg>')
    js(f'tl.fromTo("#sel{i}",{{opacity:0,scale:1.15}},{{opacity:1,scale:1,duration:0.3,ease:"expo.out",immediateRender:false}},{R(t)});')
    js(f'tl.fromTo("#cur{i}",{{opacity:0,x:260,y:220}},{{opacity:1,x:0,y:0,duration:0.55,ease:"power3.out",immediateRender:false}},{R(t-0.15)});')
    js(f'tl.to("#cur{i}",{{scale:0.8,duration:0.08,yoyo:true,repeat:1}},{R(t+0.42)});tl.to("#sel{i}",{{backgroundColor:"{AC}33",duration:0.12}},{R(t+0.45)});')
    js(f'tl.to(["#sel{i}","#cur{i}"],{{opacity:0,duration:0.18}},{R(o)});')
    cue('click', t + 0.45, -16); cue('swoosh', t - 0.15, -26)

# ---------------- DEPTH-OF-FIELD FLOATING NUMBERS ----------------
for i, D in enumerate(P.get('depthnums', [])):
    s, e = D['s'], D['e']
    for j, (txt, x, y, sz, bl) in enumerate(D['items']):
        HTML.append(f'<div class="dn" id="dn{i}_{j}" style="left:{x}px;top:{y}px;font-size:{sz}px;filter:blur({bl}px)">{txt}</div>')
        js(f'tl.fromTo("#dn{i}_{j}",{{opacity:0,y:60}},{{opacity:{D.get("op",0.55)},y:0,duration:0.5,ease:"expo.out",immediateRender:false}},{R(s+j*0.08)});'
           f'tl.to("#dn{i}_{j}",{{y:-40-{j*12},duration:{R(e-s-0.5)},ease:"none"}},{R(s+0.5)});tl.to("#dn{i}_{j}",{{opacity:0,duration:0.2}},{R(e-0.2)});')

# ---------------- punches, drift, leaks ----------------
for t, z in P.get('punches', []): js(f'tl.to("#stage",{{scale:{z},duration:0.3,ease:"power2.out"}},{R(t)});')
for t in P.get('leaks', []): leak(t)
inbd = lambda t: any(a - 0.3 <= t <= b + 0.3 for a, b in BD)
t0 = P.get('drift_from', 1.7); k = 0
while t0 < DUR - 0.4:
    d = min(3.2, DUR - t0); a, b = ((1.0, P.get('drift', 1.1)) if k % 2 == 0 else (P.get('drift', 1.1), 1.0))
    js(f'tl.fromTo("#vbg",{{scale:{a}}},{{scale:{b},duration:{d:.2f},ease:"sine.inOut",immediateRender:false}},{t0:.2f});'); t0 += d; k += 1
js(P.get('extra_js', ''))
for c in P.get('extra_cues', []): cue(*c)

sl = ''.join(f'<i class="sl" id="sl{i}"></i>' for i in range(7))
css = f'''@font-face{{font-family:SER;src:url(assets/serif_it.woff2);font-style:italic}}
.ic{{position:absolute;opacity:0;filter:drop-shadow(0 30px 40px rgba(0,0,0,.45));transform-origin:50% 60%}}
.scr{{position:absolute;z-index:15;opacity:0;overflow:visible;filter:drop-shadow(0 3px 8px rgba(0,0,0,.4))}}
.sel{{position:absolute;z-index:16;opacity:0;border:3px dashed {AC};border-radius:6px}}
.sel i{{position:absolute;width:18px;height:18px;background:#fff;border:3px solid {AC};border-radius:3px}}
.sel i:nth-child(1){{left:-11px;top:-11px}}.sel i:nth-child(2){{right:-11px;top:-11px}}.sel i:nth-child(3){{left:-11px;bottom:-11px}}.sel i:nth-child(4){{right:-11px;bottom:-11px}}
.sll{{position:absolute;left:-3px;bottom:-52px;font:700 24px POP;color:{INK};background:{AC};padding:6px 12px;border-radius:6px}}
.cur{{position:absolute;z-index:17;width:64px;height:64px;opacity:0;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5));transform-origin:20% 20%}}
.dn{{position:absolute;z-index:13;opacity:0;font-family:ANT;color:#fff;white-space:nowrap;text-shadow:0 0 30px {AC}}}
@font-face{{font-family:POP;src:url(assets/inter600.woff2);font-weight:400 600}}@font-face{{font-family:POP;src:url(assets/inter800.woff2);font-weight:700 900}}
@font-face{{font-family:SCR;src:url(assets/script.woff2)}}@font-face{{font-family:ANT;src:url(assets/anton.woff2)}}
*{{margin:0;padding:0;box-sizing:border-box}}html,body{{width:1080px;height:1920px;overflow:hidden;background:#000}}
#root{{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:POP}}
#bd{{position:absolute;inset:0;opacity:0;background:radial-gradient(90% 60% at 50% 30%,{BG1} 0%,{INK} 45%,{BG2} 100%);overflow:hidden}}
#floor{{position:absolute;left:-540px;top:1080px;width:2160px;height:1400px;transform:perspective(700px) rotateX(68deg);transform-origin:50% 0;
background-image:linear-gradient(rgba(255,255,255,.10) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.10) 2px,transparent 2px);background-size:120px 120px;
-webkit-mask-image:linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent)}}
#horizon{{position:absolute;left:0;top:1020px;width:1080px;height:180px;background:radial-gradient(50% 50% at 50% 50%,{AC}55,transparent 70%);filter:blur(20px)}}
.sl{{position:absolute;left:0;top:0;width:520px;height:3px;border-radius:3px;opacity:0;transform-origin:0 50%;transform:rotate(-24deg);
background:linear-gradient(90deg,transparent,{AC} 60%,#fff);box-shadow:0 0 14px {AC},0 0 30px {AC}88}}
#cam{{position:absolute;inset:0;perspective:1800px;perspective-origin:50% 45%}}
#zw{{position:absolute;inset:0;transform-origin:50% 50%;clip-path:inset(0px round 0px);transform-style:preserve-3d;box-shadow:0 40px 90px rgba(0,0,0,.6)}}
#stage{{position:absolute;inset:0;transform-origin:540px 700px;overflow:hidden}}
video.v{{position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover}}
.shade{{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 48%,rgba(6,8,20,.55) 100%)}}
#vig{{position:absolute;inset:0;z-index:30;pointer-events:none;background:radial-gradient(120% 85% at 50% 42%,rgba(0,0,0,0) 58%,rgba(0,0,0,.36) 100%)}}
#hw{{position:absolute;left:0;top:150px;width:1080px;text-align:center;z-index:12;perspective:900px}}
#hw .hl{{font:600 42px POP;color:#fff;opacity:.92;letter-spacing:1px}}
#hw .hb{{font:400 200px/1 ANT;color:#fff;white-space:nowrap;margin-top:8px;text-shadow:0 10px 40px rgba(0,0,0,.5)}}
#hw .hb span{{display:inline-block}} #hw .hb span:first-child{{color:{AC}}}
.bh{{position:absolute;left:0;top:70px;width:1080px;text-align:center;z-index:2;opacity:0;font:400 250px/1 ANT;color:#fff;white-space:nowrap;letter-spacing:2px;
text-shadow:0 18px 60px rgba(0,0,0,.45)}} .bh span{{background:linear-gradient(180deg,#fff 40%,{AC});-webkit-background-clip:text;background-clip:text;color:transparent}}
.pw{{position:absolute;inset:0;z-index:3}}
.cap{{position:absolute;left:0;top:1110px;width:1080px;text-align:center;z-index:14;opacity:0}} .cap:before{{content:'';position:absolute;left:140px;top:-40px;width:800px;height:420px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.42),rgba(0,0,0,0));z-index:-1}}
.cs{{font:600 42px POP;color:#fff;text-shadow:0 3px 14px rgba(0,0,0,.65)}} .cs em{{font:italic 400 60px SER;color:#fff;text-shadow:0 0 3px #000,0 4px 18px rgba(0,0,0,.9),0 0 26px {AC}aa}}
.cb{{font:400 140px/1 ANT;color:#fff;white-space:nowrap;margin-top:6px;filter:drop-shadow(0 8px 20px rgba(0,0,0,.5))}}
.cb .w{{display:inline-block}} .cb .w.a{{color:{AC}}}
.ul{{display:block;margin:14px auto 0;width:220px;height:12px;border-radius:4px;background:{AC};transform-origin:50% 50%;box-shadow:0 0 24px {AC}88}}
.cc{{font:italic 400 84px/1 SER;color:{AC};margin-top:4px;text-shadow:0 0 3px #0a1a0c,0 3px 16px rgba(0,0,0,.95),0 0 28px {AC}88}}
.wipe{{position:absolute;top:-200px;left:0;width:900px;height:2400px;z-index:20;transform:skewX(-14deg);
background:linear-gradient(90deg,{AC}00,{AC} 18%,{AC} 70%,#ffffff 86%,{AC}00);filter:blur(6px)}}
.chp{{position:absolute;left:0;top:1030px;width:1080px;text-align:center;z-index:15;opacity:0}}
.chp .l{{font:600 32px POP;letter-spacing:12px;color:#fff;text-shadow:0 3px 12px rgba(0,0,0,.6)}}
.chp .n{{font:400 250px/0.95 ANT;color:{AC};filter:drop-shadow(0 12px 30px rgba(0,0,0,.55))}}
#lk{{position:absolute;left:-200px;top:-300px;width:1500px;height:2500px;z-index:25;opacity:0;mix-blend-mode:screen;
background:radial-gradient(40% 30% at 60% 45%,#ffffffcc,{AC}88 40%,transparent 75%);filter:blur(30px)}}
#sk{{position:absolute;left:0;top:0;width:1100px;height:60px;z-index:26;opacity:0;border-radius:40px;transform-origin:100% 50%;mix-blend-mode:screen;
background:linear-gradient(90deg,transparent,{AC}cc 60%,#fff);filter:blur(8px)}}
.sp{{position:absolute;top:250px;width:520px;z-index:12;opacity:0}}
.sp .k,.bn .k,.dp .k{{font:600 28px POP;letter-spacing:9px;color:{AC}}}
.sp .t{{font:400 118px/0.98 ANT;color:#fff;margin-top:10px}}
.sp .lst{{margin-top:40px}}
.li{{font:400 60px/1 ANT;color:#fff;margin:0 0 26px;letter-spacing:1px;opacity:0;white-space:nowrap}}
.li b{{display:inline-block;font:700 26px/48px POP;width:62px;height:48px;text-align:center;border-radius:12px;margin-right:18px;vertical-align:8px;border:1.5px solid rgba(255,255,255,.25)}}
.hlc{{display:inline-block;margin-top:14px;font:700 34px POP;color:{INK};background:{AC};padding:16px 26px;border-radius:16px;opacity:0;box-shadow:0 14px 40px {AC}55}}
.bn{{position:absolute;left:70px;width:940px;top:150px;padding:38px 28px 46px;z-index:12;opacity:0;border-radius:36px;overflow:hidden;
background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.05));border:1.5px solid rgba(255,255,255,.26);
box-shadow:inset 0 1.5px 0 rgba(255,255,255,.4),0 30px 60px rgba(0,0,0,.4);text-align:center;transform-origin:50% 0}}
.bn .t{{font:400 112px/1 ANT;color:#fff;margin-top:12px;white-space:nowrap}}
.bn .cl{{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin-top:28px}}
.bn .ch{{font:700 32px POP;color:{PAPER};padding:13px 24px;border-radius:14px;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.2);opacity:0}}
.bn .ch.h{{background:{AC};color:{INK};border-color:{AC};box-shadow:0 10px 30px {AC}55}}
.bn .sh{{position:absolute;top:-200px;left:0;width:140px;height:900px;transform:rotate(18deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.28),transparent)}}
.qs{{position:absolute;left:0;top:1080px;width:1080px;text-align:center;z-index:14;opacity:0}}
.qw{{display:inline-block;font:400 98px/1.05 ANT;color:#fff;margin:6px 14px;opacity:0;filter:drop-shadow(0 8px 18px rgba(0,0,0,.5))}}
.qw:last-of-type{{color:{AC}}}
.qx{{position:absolute;left:160px;top:200px;width:760px;height:12px;background:{AC};border-radius:6px;transform:scaleX(0) rotate(-4deg);transform-origin:0 50%;box-shadow:0 0 20px {AC}}}
.dp{{position:absolute;inset:0;z-index:12;opacity:0;text-align:center;perspective:1400px}}
.dp .k{{margin-top:300px}} .dp .t{{font:400 170px/1 ANT;color:#fff;margin-top:10px}}
.stage3d{{position:absolute;left:0;top:520px;width:1080px;height:1000px;transform:rotateX(12deg);transform-origin:50% 100%}}
.db{{position:absolute;bottom:120px;width:340px;text-align:center}}
.dv{{font:400 130px/1 ANT;color:#fff;margin-bottom:18px;opacity:0}}
.dcol{{height:720px;display:flex;align-items:flex-end;justify-content:center}}
.dcol i{{display:block;width:230px;height:0;border-radius:26px 26px 6px 6px;background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.14));
box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 20px 50px rgba(0,0,0,.4)}}
.dcol i.on{{background:linear-gradient(180deg,{AC},{AC}88);box-shadow:inset 0 2px 0 rgba(255,255,255,.7),0 0 60px {AC}66}}
.dl{{font:700 34px POP;color:#fff;letter-spacing:3px;margin-top:22px}}
.stamp{{position:absolute;left:610px;top:1080px;font:400 96px/1 ANT;color:{INK};background:{AC};padding:14px 34px;border-radius:18px;opacity:0;box-shadow:0 20px 50px rgba(0,0,0,.45)}}
.pp{{position:absolute;left:360px;top:300px;width:680px;height:640px;z-index:12;opacity:0;border-radius:30px;background:{PAPER};padding:60px 40px;
box-shadow:0 40px 80px rgba(0,0,0,.5);background-image:repeating-linear-gradient(180deg,transparent 0 78px,rgba(22,35,74,.12) 78px 80px)}}
.pt,.pt2{{font:700 88px/1.2 SCR;color:{INK};white-space:nowrap}} .pt2{{margin-top:40px}}
.hlsvg{{position:absolute;left:40px;top:170px;width:600px;height:90px;mix-blend-mode:multiply}}
'''
mb = ' data-motion-blur="on"' if P.get('motion_blur', True) else ''
html = f'''<!doctype html><html lang="en" data-resolution="portrait"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1080, height=1920"/>
<script src="gsap.min.js"></script><style>{css}{P.get('extra_css','')}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{DUR}" data-width="1080" data-height="1920"{mb}>
<div id="bd"><div id="horizon"></div><div id="floor"></div>{sl}</div>
<div id="cam"><div id="zw"><div id="stage"><video id="vbg" class="v clip" src="{P.get('base','assets/base.mp4')}" muted playsinline data-start="0" data-media-start="0" data-duration="{DUR}" data-track-index="0"></video><div class="shade"></div>{"".join(STG)}</div></div></div>
{''.join(HTML)}<div id="lk"></div><div id="sk"></div><div id="vig"></div>{P.get('extra_html','')}
</div>
<script>
window.__timelines=window.__timelines||{{}};
const tl=gsap.timeline({{paused:true}});
{chr(10).join(JS)}
tl.set({{}},{{}},{DUR});
window.__timelines["main"]=tl;tl.seek(0);
</script></body></html>'''
open(os.path.join(OUT, 'index.html'), 'w').write(html)
json.dump(sorted(CUES, key=lambda c: c[1]), open(os.path.join(OUT, 'cues.json'), 'w'))
print('built: captions', len(P.get('captions', [])), 'chapters', len(P.get('chapters', [])), 'splits', len(P.get('splits', [])),
      'banners', len(P.get('banners', [])), 'datapages', len(P.get('datapages', [])), 'cues', len(CUES))
