import json,subprocess,sys
from pathlib import Path
P=Path(sys.argv[1]); k=float(sys.argv[2]); d=P/'data'
if not (d/'narration_orig.wav').exists(): (d/'narration.wav').rename(d/'narration_orig.wav')
subprocess.run(['ffmpeg','-v','error','-y','-i',str(d/'narration_orig.wav'),'-af',f'atempo={k}',str(d/'narration.wav')],check=True)
L=json.loads((d/'lines_orig.json' if (d/'lines_orig.json').exists() else d/'lines.json').read_text()); W=json.loads((d/'words_orig.json' if (d/'words_orig.json').exists() else d/'words.json').read_text())
(d/'lines_orig.json').write_text(json.dumps(L)); (d/'words_orig.json').write_text(json.dumps(W))
L['duration']=round(L['duration']/k,2)
for l in L['lines']: l['start']=round(l['start']/k,3); l['end']=round(l['end']/k,3)
for w in W: w['s']=round(w['s']/k,3); w['e']=round(w['e']/k,3)
(d/'lines.json').write_text(json.dumps(L,indent=1)); (d/'words.json').write_text(json.dumps(W))
print(P, L['duration'])
