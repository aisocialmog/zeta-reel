#!/usr/bin/env python3
"""Add split-screen glass-banner moments to a plan.json (video shrinks into a rounded frame,
translucent banner drops in above the head with title + chips synced to the words).
usage: python3 banners.py plan.json banners.json
banners.json: [{"start":11.4,"end":16.82,"kicker":"REASON 01","title":"SAB EK JAGAH","title_t":11.6,
                "chips":[["LECTURES",11.88,0],["STRUCTURED WAY",15.96,1]]}]   (1 = highlighted chip)
Captions/punches/levels inside banner windows are removed (the banner carries the text)."""
import json,sys
P=json.load(open(sys.argv[1])); B=json.load(open(sys.argv[2]))
WIN=[(b['start'],b['end']) for b in B]; inwin=lambda t:any(a-0.05<=t<e for a,e in WIN)
P['groups']=[g for g in P['groups'] if not inwin(g['s'])]
P['punches']=[p for p in P.get('punches',[]) if not inwin(p[0])]
css="""#bd{position:absolute;inset:0;z-index:0;opacity:0;background:linear-gradient(180deg,#1b2a57 0%,#16234A 45%,#0c1530 100%)}
#gl{z-index:1}
.bn{position:absolute;left:70px;width:940px;top:130px;padding:36px 24px 44px!important;z-index:8;opacity:0;border-radius:34px;
background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.06));border:1.5px solid rgba(255,255,255,.24);
box-shadow:inset 0 1.5px 0 rgba(255,255,255,.35),0 24px 50px rgba(0,0,0,.35);text-align:center;box-sizing:border-box}
.bn .k{font:600 28px INT;letter-spacing:8px;color:ACC}
.bn .t{font:400 112px/1 ANT;color:#fff;margin-top:10px;letter-spacing:.5px}
.bn .cs{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin-top:26px;padding:0 30px}
.bn .c{font:700 31px INT;color:#F6F4EE;padding:12px 24px;border-radius:14px;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.18);opacity:0}
.bn .c.h{background:ACC;color:#16234A;border-color:ACC}""".replace('ACC',P.get('accent','#3DDC5A'))
html='<div id="bd"></div>';js='';cues=[]
for i,b in enumerate(B):
    s,e,tt=b['start'],b['end'],b.get('title_t',b['start']+0.3); chips=b.get('chips',[])
    html+=f'<div class="bn" id="bn{i}"><div class="k">{b.get("kicker","")}</div><div class="t">{b["title"]}</div><div class="cs">'+''.join(f'<span class="c{" h" if h else ""}" id="bn{i}c{j}">{c}</span>' for j,(c,ct,h) in enumerate(chips))+'</div></div>'
    js+=f'tl.to("#bd",{{opacity:1,duration:0.3,ease:"power2.out"}},{s});tl.to("#zw",{{scale:0.74,y:390,clipPath:"inset(0px round 56px)",duration:0.55,ease:"power3.inOut"}},{s});'
    js+=f'tl.fromTo("#bn{i}",{{opacity:0,y:-70}},{{opacity:1,y:0,duration:0.5,ease:"expo.out",immediateRender:false}},{s+0.18});'
    js+=f'tl.fromTo("#bn{i} .t",{{opacity:0,y:24}},{{opacity:1,y:0,duration:0.4,ease:"expo.out",immediateRender:false}},{max(tt,s+0.3)});'
    for j,(c,ct,h) in enumerate(chips):
        ct=max(ct,s+0.45)
        js+=f'tl.fromTo("#bn{i}c{j}",{{opacity:0,y:16,scale:0.92}},{{opacity:1,y:0,scale:1,duration:0.32,ease:"{"back.out(1.5)" if h else "expo.out"}",immediateRender:false}},{ct});'
        cues.append(["ding" if h else "tick",ct,-24 if h else -20,"start"])
    js+=f'tl.to("#bn{i}",{{opacity:0,y:-60,duration:0.35,ease:"power3.in"}},{e-0.4});tl.to("#zw",{{scale:1,y:0,clipPath:"inset(0px round 0px)",duration:0.5,ease:"power3.inOut"}},{e-0.4});tl.to("#bd",{{opacity:0,duration:0.3}},{e-0.1});'
    cues+=[["whoosh",s,-20,"start"],["swoosh",s+0.18,-22,"start"],["click",max(tt,s+0.3),-21,"start"],["whoosh2",e-0.4,-22,"start"]]
P['extra_css']=P.get('extra_css','')+css; P['extra_html']=P.get('extra_html','')+html; P['extra_js']=P.get('extra_js','')+js
P['extra_cues']=P.get('extra_cues',[])+cues
json.dump(P,open(sys.argv[1],'w'),ensure_ascii=False,indent=0); print('added',len(B),'banner moments')
