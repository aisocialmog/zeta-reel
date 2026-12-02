import json, os
W = [[float(l.split(' ', 1)[0]), l.strip().split(' ', 1)[1]] for l in open('words_full.txt')]
DUR = 45.19
g = lambda n: f'assets/gen2_{n}.png'
L = lambda s: f'<span class="lbl">{s}</span>'
D = lambda s: f'<span class="m"><span class="ln">{s}</span></span>'
plates = [
 dict(start=8.4, end=11.42, tone='paper', bg='#f1f0e8', sweep=9.9,
      objects=[dict(src=g('calendar_45'), x=40, y=380, w=1000, t=8.45, drift=18)],
      texts=[dict(y=300, html=L('Reason 01 &nbsp;//&nbsp; Abhay Batch'), anim='fade', t=8.5),
             dict(y=1380, cls='disp', t=9.82, html=D('<em>45</em> days mein.'), sfx='thump'),
             dict(y=1530, cls='body', t=10.58, anim='fade', html='Pura syllabus cover.')]),
 dict(start=11.42, end=16.45, tone='paper', bg='#f1f0e8', sweep=14.4,
      objects=[dict(src=g('all_in_one'), x=40, y=330, w=1000, t=11.45, drift=14)],
      texts=[dict(y=300, html=L('Sab kuch &nbsp;//&nbsp; ek jagah'), anim='fade', t=11.5),
             dict(x=90, y=1350, w=420, cls='lbl', t=11.88, anim='fade', html='01&nbsp; Lectures', sfx='tick'),
             dict(x=560, y=1350, w=420, cls='lbl', t=12.44, anim='fade', html='02&nbsp; Notes', sfx='tick'),
             dict(x=90, y=1400, w=420, cls='lbl', t=12.92, anim='fade', html='03&nbsp; Practice', sfx='tick'),
             dict(x=560, y=1400, w=420, cls='lbl', t=13.58, anim='fade', html='04&nbsp; Revision', sfx='tick'),
             dict(x=90, y=1450, w=420, cls='lbl', t=13.96, anim='fade', html='05&nbsp; Resources', sfx='tick'),
             dict(y=1530, cls='disp', style='font-size:112px', t=15.96, html=D('Ek <em>structured</em> way.'))]),
 dict(start=18.28, end=20.4, tone='obsidian', bg='#1a2b4f', sweep=19.9,
      objects=[dict(src=g('confusion_to_path'), x=0, y=640, w=1080, t=18.3, drift=20)],
      texts=[dict(y=300, cls='disp', style='font-size:120px', t=18.34, html=D('Kisse?')),
             dict(y=420, cls='disp', style='font-size:120px', t=19.1, html=D('Kya?')),
             dict(y=540, cls='disp', style='font-size:120px', t=19.88, html=D('<em>Kahan se?</em>'))]),
 dict(start=27.95, end=33.8, tone='obsidian', bg='#16234A', sweep=32.3,
      objects=[dict(src=g('pareto_80_20'), x=60, y=700, w=960, t=28.0, drift=22, push=[32.3, 1.22])],
      texts=[dict(y=260, html=L('The 80/20 rule'), anim='fade', t=28.05),
             dict(x=80, y=330, w=470, cls='huge', t=28.94, count=[0, 20], count_dur=0.6, html=D('<em><span class="num">20</span>%</em>'), sfx='thump'),
             dict(x=90, y=610, w=430, cls='body', t=29.52, anim='fade', html='topics'),
             dict(x=540, y=330, w=470, cls='huge', t=30.3, count=[0, 80], count_dur=0.7, html=D('<span class="num">80</span>%'), sfx='thump'),
             dict(x=550, y=610, w=430, cls='body', t=30.88, anim='fade', html='of the questions'),
             dict(y=1640, cls='lbl', align='center', w=920, t=32.74, anim='fade', html='Zyada focus &nbsp;→&nbsp; strong part')]),
 dict(start=39.1, end=41.86, tone='obsidian', bg='#16234A', sweep=40.2,
      objects=[dict(src=g('marksheet_95'), x=40, y=380, w=1000, t=39.12, drift=16)],
      texts=[dict(y=300, html=L('Reason 03 &nbsp;//&nbsp; Last year'), anim='fade', t=39.15),
             dict(y=1460, cls='disp', style='font-size:116px', t=40.12, html=D('<em>Toppers</em> ne bhi'), sfx='thump'),
             dict(y=1590, cls='body', t=40.9, anim='fade', html='Abhay Batch use kiya tha.')]),
]
if os.environ.get('NOPLATES'): plates = []
chapters = [dict(t=4.6, out=5.42, num='01', title='Status // zero prep', rotY=-4),
            dict(t=20.44, out=21.3, num='02', title='Mode // revision', rotY=4),
            dict(t=38.24, out=38.97, num='03', title='Proof // toppers', rotY=-4)]
behind = [dict(text='3', label='reasons', top=60, size=600, x=-250, cutout='assets/personG.webm', cut_start=0, cut_len=3.6, **{'in': 0.0, 'out': 2.56}),
          dict(text='95%', label='agar score karna hai', top=40, size=400, count=95, count_from=70, count_dur=0.55, cutout='assets/personG.webm', cut_start=0, cut_len=3.6, **{'in': 2.78, 'out': 3.46}),
          dict(text='95%+', label='score karne ke liye', top=40, size=380, count=95, count_from=60, count_dur=0.9, cutout='assets/person_endG.webm', cut_start=41.7, cut_len=3.49, **{'in': 43.18, 'out': DUR})]
busy = [(p['start'] - 0.24, p['end']) for p in plates] + [(c['t'], c['out'] + 0.02) for c in chapters] + [(0.0, 0.78), (2.76, 3.5), (43.15, 43.72)]
inbusy = lambda t: any(a <= t < b for a, b in busy)
sty = {'definitely': 'it', 'nahi': 'it acc', 'best': 'it acc', 'complete': 'it', 'strong': 'it acc', 'part': 'it acc', 'revision': 'it',
       'sufficient': 'it acc', 'score': 'it', 'structured': 'it', 'join': 'it'}
breaks = {5.44, 8.4, 11.44, 16.9, 21.32, 23.5, 25.12, 27.92, 33.82, 36.68, 38.98, 41.88, 43.74}
groups = []; cur = None
seen_nahi = 0
for i, (t, w) in enumerate(W):
    if inbusy(t): cur = None; continue
    st = sty.get(w, '')
    if w == 'nahi':
        seen_nahi += 1; st = 'it acc' if seen_nahi == 1 else ''
    if cur is None or len(cur['w']) >= 3 or t in breaks or t - cur['last'] > 0.34 or len(''.join(x[0] for x in cur['w'])) + len(w) > 20:
        cur = dict(t=t, w=[], last=t); groups.append(cur)
    cur['w'].append([w, st, t]); cur['last'] = t
caps = []
for k, gp in enumerate(groups):
    nxt = groups[k + 1]['t'] if k + 1 < len(groups) else DUR
    e = min(nxt - 0.02, gp['last'] + 0.55)
    for a, b in busy:
        if gp['t'] < a < e: e = a - 0.02
    if e - gp['t'] >= 0.18: caps.append(dict(t=round(gp['t'], 2), e=round(e, 2), words=gp['w']))
plan = dict(colors=dict(accent='#3DDC5A', accent_on_paper='#1C8F3F', obs='#16234A', paper='#F1F0E7', pink='#16234A'), duration=DUR, base='assets/base_graded.mp4', motion_blur=True, handheld=1.0,
 behind=behind, chapters=chapters, captions=caps, plates=plates,
 streams=[[2.8, 4.3], [24.6, 26.1]],
 marks=[],
 punchcuts=[[0.0, 1.08], [1.46, 1.16], [2.78, 1.08], [5.42, 1.0], [6.6, 1.14], [7.98, 1.0], [11.42, 1.0], [16.45, 1.12], [18.28, 1.0], [20.4, 1.0], [21.3, 1.0], [22.72, 1.14],
            [23.5, 1.0], [24.6, 1.18], [25.12, 1.0], [26.66, 1.12], [27.92, 1.0], [33.8, 1.14], [35.44, 1.2], [36.68, 1.14], [37.44, 1.04], [38.97, 1.0], [41.86, 1.16], [42.58, 1.22], [43.18, 1.08]],
 pushes=[[0, 2.78, 1.0, 1.035], [5.42, 3.0, 1.0, 1.035], [16.45, 1.83, 1.0, 1.035], [21.3, 6.6, 1.0, 1.035], [33.8, 4.4, 1.0, 1.035], [41.86, 3.3, 1.0, 1.035]],
 extra_cues=[['riser', 2.78, -27, 'end'], ['riser', 43.18, -25, 'end'], ['drone', 0.0, -34, 'start']])
json.dump(plan, open('plan_v41.json', 'w'), ensure_ascii=False, indent=1)
print(len(caps), 'caption groups;', len(plates), 'plates')
for c in caps[:10]: print(c['t'], c['e'], [x[0] for x in c['words']])
