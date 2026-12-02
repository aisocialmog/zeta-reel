#!/usr/bin/env python3
"""Build a HyperFrames index.html + cues.json from plan.json.
usage: python3 engine.py plan.json project_dir
Everything visual is driven by plan.json (see SKILL.md -> plan schema)."""
import json,sys,os
P=json.load(open(sys.argv[1])); OUTD=sys.argv[2]
PAL={'devesh':dict(accent='#F5C542',paper='#FFF9EB',ink='#191919',soft='#FBE9A7',shadow='#73754A',grade='245,197,66'),
     'nishant':dict(accent='#3DDC5A',paper='#F6F4EE',ink='#16234A',soft='#D6E5F8',shadow='#0E1733',grade='70,130,255')}
pal=PAL.get(P.get('palette','devesh'),PAL['devesh']); pal.update(P.get('palette_override',{}))
Y,IV,INK,BU,OL,GR=pal['accent'],pal['paper'],pal['ink'],pal['soft'],pal['shadow'],pal['grade']
DUR=P['duration']; A=[]; cues=[]; clicks=[]
def cue(n,t,db,al='start'): cues.append([n,round(t,3),db,al])
# ---------- caption groups ----------
hc=[]
for i,g in enumerate(P.get('groups',[])):
    s,e=g['s'],g['e']; sm,bg,sc=g.get('small',''),g.get('big',''),g.get('script','')
    tb=g.get('tb',s); ts=g.get('ts',s); top=g.get('top',1150)
    h=f'<div id="g{i}" class="grp" style="top:{top}px">'
    if sm: h+=f'<div class="gs">{sm}</div>'
    if bg: h+=f'<div class="gb">{bg}</div><i class="ul"></i>'
    if sc: h+=f'<div class="gsc{" solo" if not bg else ""}">{sc}</div>'
    hc.append(h+'</div>')
    A.append(f'tl.set("#g{i}",{{opacity:1}},{s});')
    if sm: A.append(f'tl.fromTo("#g{i} .gs",{{opacity:0,y:18}},{{opacity:1,y:0,duration:0.16,ease:"power2.out"}},{s});')
    if bg: A.append(f'tl.fromTo("#g{i} .gb",{{opacity:0,y:50,scale:1.12}},{{opacity:1,y:0,scale:1,duration:0.22,ease:"power3.out"}},{tb});'); cue('click',tb,-19); A.append(f'tl.fromTo("#g{i} .ul",{{scaleX:0}},{{scaleX:1,duration:0.35,ease:"power3.out",immediateRender:false}},{tb+0.08});')
    if sc: A.append(f'tl.fromTo("#g{i} .gsc",{{opacity:0,clipPath:"inset(0 100% 0 0)"}},{{opacity:1,clipPath:"inset(0 0% 0 0)",duration:0.38,ease:"power1.out"}},{ts});')
    A.append(f'tl.to("#g{i}",{{opacity:0,duration:0.08}},{e-0.08});')
    A.append(f'tl.to("#stage",{{scale:{g.get("zoom",[1.0,1.1][i%2])},duration:0.28,ease:"power2.out"}},{s});')
# ---------- b-roll ----------
brh=''
for k,b in enumerate(P.get('broll',[])):
    d=round(b['end']-b['start'],3)
    brh+=f'<video id="br{k}" class="v clip" src="{b["src"]}" muted playsinline data-start="{b["start"]}" data-media-start="0" data-duration="{d}" data-track-index="2"></video>'
    pass
    cue('whoosh2',b['start'],-25,'peak')
# ---------- hook ----------
H=P.get('hook',{}); hook_html=''; pw=''
if H:
    em=H.get('emojis',['📚','💯','✍️','🤔'])
    hook_html=''.join(f'<div class="fe" id="fe{i}" style="left:{x}px;top:{y}px">{e}</div>' for i,(e,(x,y)) in enumerate(zip(em,[(30,120),(820,300),(10,1350),(830,1500)])))
    snap=H.get('snap',0.92)
    A.append('tl.set("#zw",{scale:0.66},0);tl.fromTo("#zw",{scale:0.56},{scale:0.66,duration:0.35,ease:"back.out(1.7)",immediateRender:false},0);')
    if em: A.append('[[0,0.05,-12],[1,0.14,10],[2,0.22,-10],[3,0.3,12]].forEach(([i,t,r])=>{tl.fromTo("#fe"+i,{opacity:0,scale:0.2,rotation:r*3},{opacity:1,scale:1,rotation:r,duration:0.32,ease:"back.out(2.4)"},t);tl.to("#fe"+i,{y:i%2?16:-16,duration:0.2,yoyo:true,repeat:1,ease:"sine.inOut"},t+0.32);});')
    A.append(f'tl.to("#zw",{{scale:1,clipPath:"inset(0px round 0px)",duration:0.2,ease:"power3.in"}},{snap});')
    if em: A.append(f'[[0,-520,-420],[1,520,-420],[2,-520,520],[3,520,520]].forEach(([i,x,y])=>tl.to("#fe"+i,{{x:x,y:y,opacity:0,rotation:i%2?70:-70,duration:0.22,ease:"power3.in"}},{snap}));')
    for t in ((0.05,0.14,0.22,0.3) if em else ()): cue('pop',t,-20)
    cue('whoosh',snap,-17,'end')
    if H.get('big'):
        bi,bo=H.get('big_in',snap+0.22),H.get('big_out',3.4)
        A.append(f'tl.fromTo("#big",{{opacity:0,scale:1.8}},{{opacity:1,scale:1,duration:0.24,ease:"power4.out"}},{bi});tl.to("#big",{{scale:1.06,duration:{bo-bi-0.3:.2f},ease:"none"}},{bi+0.24});tl.to("#big",{{opacity:0,duration:0.1}},{bo});')
        cue('swoosh2',bi,-18,'peak'); cue('drop',bi,-15,'peak')
        if H.get('cutout'): pw=f'<div id="pw"><video id="vp" class="v clip" src="assets/person.webm" muted playsinline data-start="0" data-media-start="0" data-duration="{H.get("cutout_len",3.45)}" data-track-index="1"></video><div class="grade g1"></div></div>'
# ---------- scenes ----------
sc=''
for k,S in enumerate(P.get('scenes',[])):
    T=S['type']; s,e=S['start'],S['end']; sid=f's{k}'
    if T in ('cards','stats','hand','spot'):
        A.append(f'tl.fromTo("#{sid}",{{opacity:1,x:-1080}},{{opacity:1,x:0,duration:0.3,ease:"power3.out"}},{s});tl.to("#{sid}",{{x:1080,duration:0.28,ease:"power3.in"}},{e-0.28});')
        cue('swoosh',s,-18,'peak'); cue('swoosh2',e-0.28,-19,'peak')
    if T=='cards':
        cs=S['cards']; inner=''
        for j,c in enumerate(cs):
            lis=''.join(f'<li>{it}</li>' for it in c.get('items',[]))
            inner+=f'<div class="mc" id="{sid}c{j}"><div class="mh"><span>{c.get("kicker","")}</span>{c["header"]}</div>{"<ol>"+lis+"</ol>" if lis else ""}{"<div class=lb>"+c["label"]+"</div>" if c.get("label") else ""}</div>'
            A.append(f'tl.set("#{sid}c{j}",{{x:1100}},0);tl.fromTo("#{sid}c{j}",{{x:1100,rotation:10}},{{x:0,rotation:0,duration:0.4,ease:"power3.inOut",immediateRender:false}},{c["t"]});'); cue('pop',c['t']+0.1,-18)
            if j+1<len(cs): A.append(f'tl.to("#{sid}c{j}",{{x:-1100,rotation:-10,duration:0.4,ease:"power3.inOut"}},{cs[j+1]["t"]});'); cue('swoosh2',cs[j+1]['t'],-20,'peak')
        foot=f'<div class="snap" id="{sid}f">{S["footer"]}</div>' if S.get('footer') else ''
        if foot: A.append(f'tl.fromTo("#{sid}f",{{opacity:0,y:20}},{{opacity:1,y:0,duration:0.2}},{cs[-1]["t"]+0.6});')
        sc+=f'<div id="{sid}" class="cut pg"><div class="arc"></div><div class="ttl">{S.get("title","")}</div>{inner}{foot}</div>'
    elif T=='stats':
        rows=''
        for j,b in enumerate(S['bars']):
            rows+=f'<div class="row" style="top:{760+j*300}px"><div class="lab">{b["label"]}</div><div class="bar"><div class="fill f{j%2}" id="{sid}b{j}">{b["text"]}</div></div></div>'
            A.append(f'tl.to("#{sid}b{j}",{{width:"{b["value"]}%",duration:0.65,ease:"power3.out"}},{b["t"]});'); cue('tick' if j==0 else 'ding',b['t'],-17)
        sc+=f'<div id="{sid}" class="cut pg st"><div class="ttl" style="top:330px">{S.get("title","")}</div>{rows}</div>'
    elif T=='hand':
        sc+=f'<div id="{sid}" class="cut pg"><div class="hptx" id="{sid}t">{S["text"]}</div><svg class="hpu" viewBox="0 0 780 80"><path id="{sid}u" d="M10,50 C200,20 420,70 600,36 C680,24 740,30 770,40" fill="none" stroke="{Y}" stroke-width="14" stroke-linecap="round" stroke-dasharray="820" stroke-dashoffset="820"/></svg></div>'
        A.append(f'tl.to("#{sid}t",{{clipPath:"inset(0 0% 0 0)",duration:0.65,ease:"power1.inOut"}},{s+0.15});tl.to("#{sid}u",{{strokeDashoffset:0,duration:0.3}},{s+0.75});'); cue('pen',s+0.15,-16)
    elif T=='spot':
        a,b=S['a'],S.get('b')
        sc+=f'<div id="{sid}" class="cut spot"><div class="cone" id="{sid}c"></div><div class="orb"></div><div class="ico" id="{sid}ia" style="top:1290px">{a["icon"]}</div><div class="spt" id="{sid}ta" style="top:1520px">{a["text"]}</div>'
        A.append(f'tl.fromTo("#{sid}c",{{rotation:-60,opacity:0}},{{rotation:0,opacity:1,duration:0.35}},{s+0.15});tl.fromTo("#{sid}ia",{{opacity:0,scale:0.4,rotation:-90}},{{opacity:1,scale:1,rotation:0,duration:0.3,ease:"back.out(2)"}},{a["t"]});tl.fromTo("#{sid}ta",{{opacity:0}},{{opacity:1,duration:0.3}},{a["t"]+0.1});'); cue('drop',s+0.15,-17,'peak'); cue('pop',a['t'],-18)
        if b:
            sc+=f'<div class="ico" id="{sid}ib" style="top:380px">{b["icon"]}</div><div class="spt" id="{sid}tb" style="top:200px">{b["text"]}</div>'
            A.append(f'tl.to(["#{sid}ia","#{sid}ta"],{{opacity:0,duration:0.15}},{b["t"]-0.25});tl.to("#{sid}c",{{rotation:180,duration:0.4,ease:"power3.inOut"}},{b["t"]-0.25});tl.fromTo("#{sid}ib",{{opacity:0,scale:0.4}},{{opacity:1,scale:1,duration:0.3,ease:"back.out(2)"}},{b["t"]});tl.fromTo("#{sid}tb",{{opacity:0}},{{opacity:1,duration:0.3}},{b["t"]+0.1});'); cue('swoosh2',b['t']-0.25,-19,'peak')
        sc+='</div>'
    elif T=='levels':
        items=''.join(f'<div class="lp lp{j}" id="{sid}l{j}">{it["name"]}<em>{it["tag"]}</em></div>' for j,it in enumerate(S['items']))
        sc+=f'<div id="{sid}" class="lv"><div class="t">{S.get("title","")}</div>{items}</div>'
        A.append(f'tl.fromTo("#{sid}",{{opacity:0}},{{opacity:1,duration:0.15}},{s});tl.to("#{sid}",{{opacity:0,duration:0.12}},{e-0.12});')
        for j,it in enumerate(S['items']): A.append(f'tl.fromTo("#{sid}l{j}",{{opacity:0,x:-120}},{{opacity:1,x:0,duration:0.24,ease:"back.out(1.8)"}},{it["t"]});'); cue('pop',it['t'],-18)
    elif T=='ruler':
        labs=S['labels']; on=S.get('on',[]); sp=280
        tr=''.join(f'<b class="{"on" if l in on else ""}" style="left:{200+j*sp}px">{l}</b><i style="left:{200+j*sp}px"></i>' for j,l in enumerate(labs))
        first=labs.index(on[0]) if on else 0; shift=200+first*sp-180
        sc+=f'<div id="{sid}" class="ruler"><div class="rsm">{S.get("lead","")}</div><div class="rtrack" id="{sid}k"><div class="rbase"></div>{tr}<div class="rhl" id="{sid}h" style="left:{200+first*sp-40}px">{S.get("hl","")}</div></div></div>'
        A.append(f'tl.fromTo("#{sid}",{{opacity:0,y:30}},{{opacity:1,y:0,duration:0.2}},{s});tl.fromTo("#{sid}k",{{x:0}},{{x:-{shift},duration:0.8,ease:"power3.inOut"}},{s+0.02});tl.to("#{sid}h",{{width:{sp*max(1,len(on)-1)+80},duration:0.4}},{s+0.5});tl.to("#{sid}",{{opacity:0,duration:0.12}},{e-0.12});')
        cue('swoosh',s,-19,'peak'); cue('tick',s+0.5,-17)
    elif T=='roadmap':
        st=S['steps']; sc+=f'<div id="{sid}" class="rm">'+''.join(f'<i id="{sid}r{j}">{x["label"]}</i>' for j,x in enumerate(st))+'</div>'
        A.append(f'tl.fromTo("#{sid}",{{opacity:0,y:-30}},{{opacity:1,y:0,duration:0.2}},{s});tl.to("#{sid}",{{opacity:0,duration:0.15}},{e-0.15});')
        for j,x in enumerate(st): A.append(f'tl.to("#{sid}r{j}",{{backgroundColor:"{Y}",color:"{INK}",borderColor:"{Y}",scale:1.12,duration:0.12}},{x["t"]});tl.to("#{sid}r{j}",{{scale:1,duration:0.15}},{x["t"]+0.12});'); cue('tick',x['t'],-22)
    elif T=='cta':
        sc+=f'<div id="{sid}" class="cv"><img src="{S["image"]}"/><div>{S.get("text","link DM me 📩")}</div></div>'
        A.append(f'tl.fromTo("#{sid}",{{opacity:0,scale:0.4,rotation:-20}},{{opacity:1,scale:1,rotation:6,duration:0.3,ease:"back.out(2)"}},{s});tl.to("#{sid}",{{opacity:0,duration:0.15}},{e-0.15});'); cue('pop',s,-16)
# ---------- transitions ----------
for t,z in P.get('punches',[]): A.append(f'tl.to("#stage",{{scale:{z},duration:0.3,ease:"power2.out"}},{t});')
t0=P.get('drift_from',3.6);k=0
while t0<DUR-0.5:
    d=min(3.2,DUR-t0); a,b=((1.0,P.get('drift',1.08)) if k%2==0 else (P.get('drift',1.08),1.0))
    A.append(f'tl.fromTo("#vbg",{{scale:{a}}},{{scale:{b},duration:{d:.2f},ease:"sine.inOut",immediateRender:false}},{t0:.2f});'); t0+=d;k+=1
A.append(P.get('extra_js',''))
for g in P.get('glows',[]):
    gid='#gY' if g.get('kind','accent')=='accent' else '#gI'
    A.append(f'tl.fromTo("{gid}",{{opacity:0,x:-300}},{{opacity:1,x:0,duration:0.14,ease:"power2.out",immediateRender:false}},{g["t"]-0.1});tl.to("{gid}",{{opacity:0,x:300,duration:0.3,ease:"power2.in"}},{g["t"]+0.06});'); cue('flash',g['t'],-23,'peak')
for t in P.get('orbs',[]):
    A.append(f'tl.fromTo("#orbT",{{opacity:1,x:-100,y:1500}},{{opacity:1,x:1100,y:300,duration:0.35,ease:"power2.inOut",immediateRender:false}},{t-0.18});tl.set("#orbT",{{opacity:0}},{t+0.18});tl.fromTo("#streak",{{opacity:0.9,x:-1000,y:1480,rotation:-34,scaleX:0.3}},{{opacity:0,x:600,y:420,rotation:-34,scaleX:1,duration:0.36,ease:"power2.inOut",immediateRender:false}},{t-0.18});'); cue('swoosh2',t,-20,'peak')
for c in P.get('extra_cues',[]): cue(*c)
cue('boom',DUR-0.2,-18,'peak')
css=f'''@font-face{{font-family:INT;src:url(assets/inter600.woff2);font-weight:400 600}}@font-face{{font-family:INT;src:url(assets/inter800.woff2);font-weight:700 900}}
@font-face{{font-family:SCR;src:url(assets/script.woff2);}}
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:1080px;height:1920px;overflow:hidden;background:#000}}
#root{{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:INT}}
#page0{{position:absolute;inset:0;background:linear-gradient(170deg,{BU} 0%,{IV} 60%,{IV} 100%)}}
#gl,#zw,#stage{{position:absolute;inset:0;transform-origin:540px 760px}}
#zw{{clip-path:inset(0px round 64px)}}
#bgw,#pw{{position:absolute;inset:0}} #bgw{{z-index:1}} #pw{{z-index:4}}
video.v{{position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover}}
.grade{{position:absolute;inset:0}}
.g1{{background:linear-gradient(180deg,rgba({GR},.24),rgba({GR},.12) 55%,rgba({GR},.17));mix-blend-mode:soft-light}}
.g2{{background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(8,8,16,.45) 100%)}}
#big{{position:absolute;top:250px;left:0;width:1080px;text-align:center;z-index:3;opacity:0;font:800 250px INT;letter-spacing:-.06em;color:{Y};text-shadow:4px 4px 0 {OL},8px 8px 0 {OL},12px 12px 0 {OL},18px 24px 34px rgba(0,0,0,.35)}}
#brw{{position:absolute;inset:0;z-index:4}}
.grp{{position:absolute;left:0;width:1080px;text-align:center;z-index:6;opacity:0}}
.gs{{font:600 42px INT;color:#fff;letter-spacing:-.01em;text-shadow:0 3px 14px rgba(0,0,0,.6)}}
.gb{{font:800 98px INT;letter-spacing:-.045em;line-height:1.04;background:linear-gradient(180deg,{IV} 30%,{Y} 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 18px rgba(0,0,0,.5));white-space:nowrap}}
.ul{{display:block;margin:8px auto 0;width:220px;height:8px;border-radius:8px;background:linear-gradient(90deg,{Y},{Y}00);transform:scaleX(0);transform-origin:0 50%;box-shadow:0 0 18px {Y}aa}}
#vig{{position:absolute;inset:0;z-index:9;pointer-events:none;background:radial-gradient(120% 85% at 50% 42%,rgba(0,0,0,0) 55%,rgba(0,0,0,.38) 100%)}}
.gb .em{{-webkit-text-fill-color:initial;color:#fff}}
.gsc{{font:400 72px SCR;color:#fff;margin-top:-22px;text-shadow:0 3px 12px rgba(0,0,0,.55)}} .gsc.solo{{font-size:140px;margin-top:0}}
.cut{{position:absolute;inset:0;z-index:5;opacity:0;overflow:hidden}}
.pg{{background:linear-gradient(170deg,{BU} 0%,{IV} 55%,{IV} 100%)}}
.arc{{position:absolute;left:-300px;top:1000px;width:1680px;height:900px;border-radius:50%;border:46px solid {BU};border-bottom-color:transparent;border-left-color:transparent;border-right-color:transparent;opacity:.9}}
.ttl{{position:absolute;left:0;width:1080px;text-align:center;top:190px;font:400 130px SCR;color:{INK}}}
.mc{{position:absolute;left:110px;top:430px;width:860px;border-radius:30px;background:{INK};box-shadow:0 26px 60px rgba(0,0,0,.25);padding:26px}}
.mh{{font:800 64px INT;letter-spacing:-.03em;color:{IV};padding:6px 10px 18px}} .mh span{{display:block;font:600 28px INT;letter-spacing:.14em;color:{Y};margin-bottom:4px}}
.mc ol{{background:{IV};border-radius:20px;padding:26px 30px 26px 74px;font:500 36px INT;color:{INK};line-height:1.32}} .mc li{{margin:6px 0}} .mc li b{{font-weight:800}}
.mc .lb{{font:600 40px INT;color:{IV};text-align:center;margin-top:16px}}
.snap{{position:absolute;left:0;width:1080px;text-align:center;top:1620px;font:600 40px INT;color:{INK};opacity:0}}
.rm{{position:absolute;top:120px;left:0;width:1080px;z-index:6;opacity:0;display:flex;justify-content:center;gap:10px}}
.rm i{{font:700 28px INT;font-style:normal;color:{IV};background:rgba(20,20,30,.55);border:2px solid rgba(255,255,255,.35);padding:10px 16px;border-radius:40px}}
.ruler{{position:absolute;top:1110px;left:0;width:1080px;height:330px;z-index:6;opacity:0;overflow:hidden}}
.rsm{{position:absolute;top:0;left:0;width:1080px;text-align:center;font:600 52px INT;color:#fff;text-shadow:0 3px 14px rgba(0,0,0,.6)}}
.rtrack{{position:absolute;left:0;top:80px;height:240px;width:3000px}}
.rtrack b{{position:absolute;top:0;font:500 92px INT;letter-spacing:-.03em;color:#fff;transform:translateX(-50%);text-shadow:0 4px 14px rgba(0,0,0,.5)}} .rtrack b.on{{color:{Y};font-weight:800}}
.rtrack i{{position:absolute;top:140px;width:3px;height:44px;background:rgba(255,255,255,.9)}}
.rbase{{position:absolute;left:0;top:182px;width:3000px;height:3px;background:rgba(255,255,255,.9)}}
.rhl{{position:absolute;top:196px;height:56px;width:0;background:{Y};border-radius:10px;font:800 34px INT;color:{INK};line-height:56px;text-align:center;overflow:hidden;white-space:nowrap}}
.lv{{position:absolute;left:0;top:1180px;width:1080px;z-index:6;opacity:0;text-align:center}} .lv .t{{font:400 100px SCR;color:#fff;text-shadow:0 3px 12px rgba(0,0,0,.6)}}
.lp{{display:block;width:760px;margin:16px auto 0;border-radius:24px;background:{IV};padding:18px 30px;font:800 54px INT;letter-spacing:-.03em;color:{INK};text-align:left;opacity:0;box-shadow:0 14px 34px rgba(0,0,0,.35)}}
.lp em{{font-style:normal;float:right;font:600 40px INT;color:{IV};background:{INK};padding:6px 20px;border-radius:30px;margin-top:4px}} .lp1{{background:{BU}}} .lp2{{background:{Y}}}
.st .row{{position:absolute;left:110px;width:860px}} .st .lab{{font:700 46px INT;color:{INK};margin-bottom:16px}}
.st .bar{{height:110px;border-radius:22px;background:rgba(0,0,0,.08);overflow:hidden}}
.st .fill{{overflow:hidden;height:110px;width:0;border-radius:22px;font:800 66px INT;color:{INK};line-height:110px;padding-left:28px;white-space:nowrap}} .f0{{background:{BU}}} .f1{{background:{Y}}}
.hptx{{position:absolute;left:0;width:1080px;top:780px;text-align:center;font:400 118px SCR;color:{INK};line-height:1.25;white-space:nowrap;clip-path:inset(0 100% 0 0)}}
.hpu{{position:absolute;left:160px;top:910px;width:780px;height:80px;overflow:visible}}
.spot{{background:radial-gradient(70% 50% at 50% 45%,#2a2a2e,#111114 85%)}}
.spot:before{{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);background-size:270px 270px}}
.orb{{position:absolute;left:480px;top:800px;width:120px;height:120px;border-radius:50%;background:#fff;box-shadow:0 0 60px rgba(255,255,255,.6)}}
.cone{{position:absolute;left:340px;top:860px;width:400px;height:640px;transform-origin:50% 0;background:linear-gradient(180deg,rgba(255,255,255,.65),rgba(255,255,255,0));clip-path:polygon(42% 0,58% 0,100% 100%,0 100%);filter:blur(4px)}}
.ico{{position:absolute;left:0;width:1080px;text-align:center;font-size:170px;opacity:0}}
.spt{{position:absolute;left:0;width:1080px;text-align:center;font:400 120px SCR;color:#fff;opacity:0}}
.cv{{position:absolute;right:70px;top:300px;width:300px;z-index:6;opacity:0;border-radius:22px;background:{INK};padding:14px;box-shadow:0 20px 50px rgba(0,0,0,.4)}}
.cv img{{width:272px;border-radius:14px;display:block}} .cv div{{font:700 30px INT;color:{IV};text-align:center;margin-top:10px}}
.fe{{position:absolute;z-index:7;font-size:200px;opacity:0;filter:drop-shadow(0 24px 26px rgba(0,0,0,.35))}}
#gY{{position:absolute;inset:0;z-index:8;opacity:0;background:radial-gradient(80% 60% at 40% 60%,{Y}ee,{Y}99 50%,{Y}00 90%);mix-blend-mode:screen}}
#gI{{position:absolute;inset:0;z-index:8;opacity:0;background:radial-gradient(80% 60% at 50% 60%,{IV}ee,{BU}99 50%,{BU}00 90%);mix-blend-mode:screen}}
#orbT{{position:absolute;left:0;top:0;width:70px;height:70px;border-radius:50%;background:#fff;z-index:8;opacity:0;box-shadow:0 0 40px 14px rgba(255,255,255,.7)}}
#streak{{position:absolute;left:0;top:0;width:900px;height:46px;border-radius:30px;z-index:8;opacity:0;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.95));filter:blur(6px);transform-origin:100% 50%}}'''
html=f'''<!doctype html>
<html lang="en" data-resolution="portrait"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1080, height=1920"/>
<script src="gsap.min.js"></script><style>{css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{DUR}" data-width="1080" data-height="1920">
<div id="page0"></div>
<div id="gl"><div id="zw"><div id="stage">
 <div id="bgw"><video id="vbg" class="v clip" src="{P.get('base','assets/base.mp4')}" muted playsinline data-start="0" data-media-start="0" data-duration="{DUR}" data-track-index="0"></video><div class="grade g1"></div><div class="grade g2"></div></div>
 {'<div id="big">'+H['big']+'</div>' if H.get('big') else ''}{pw}
</div></div></div>
<div id="brw">{brh}<div class="grade g2"></div></div>
{"".join(hc)}{sc}{hook_html}
<div id="gY"></div><div id="gI"></div><div id="streak"></div><div id="orbT"></div><div id="vig"></div>{P.get('extra_html','')}<style>{P.get('extra_css','')}</style>
</div>
<script>
const tl=gsap.timeline({{paused:true}});
{chr(10).join(A)}
tl.set({{}},{{}},{DUR});
window.__timelines["main"]=tl;tl.seek(0);
</script></body></html>'''
open(os.path.join(OUTD,'index.html'),'w').write(html)
json.dump(cues,open(os.path.join(OUTD,'cues.json'),'w'))
print('built',len(P.get('groups',[])),'groups',len(P.get('scenes',[])),'scenes',len(cues),'cues')
