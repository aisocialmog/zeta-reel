#!/usr/bin/env python3
"""Voice untouched + ducked music bed + SFX from cues.json.
usage: python3 mix.py VOICE_MEDIA MUSIC.mp3 SFX_DIR CUES.json OUT.wav [music_start_s] [switch_at_s music2_start_s]
SFX_DIR must contain (any subset): click pop whoosh whoosh2 swoosh swoosh2 flash drop ding tick pen boom riser .mp3"""
import numpy as np,subprocess,json,sys,os
sr=48000
def load(p,ss=None,t=None):
    c=['ffmpeg','-v','error']+(['-ss',str(ss)] if ss is not None else [])+(['-t',str(t)] if t else [])+['-i',p,'-f','f32le','-ac','2','-ar',str(sr),'-']
    return np.frombuffer(subprocess.run(c,capture_output=True).stdout,np.float32).reshape(-1,2).copy()
def env(x,w): k=np.ones(w)/w; return np.convolve(np.abs(x).mean(1),k,'same')
V,M,SD,CJ,OUT=sys.argv[1:6]; ms=float(sys.argv[6]) if len(sys.argv)>6 else 0
vo=load(V); N=len(vo)
mus=np.zeros((N,2),np.float32); m=load(M,ss=ms)
if len(sys.argv)>8:
    sw,m2s=float(sys.argv[7]),float(sys.argv[8]); a=m[:int((sw-0.25)*sr)]; f=int(.04*sr); a[-f:]*=np.linspace(1,0,f)[:,None]; mus[:len(a)]=a
    b=load(M,ss=m2s)[:N-int(sw*sr)]; mus[int(sw*sr):int(sw*sr)+len(b)]=b
else:
    while len(m)<N: m=np.concatenate([m,m])
    mus[:]=m[:N]
act=(env(vo,int(.03*sr))>0.02).astype(float); step=48; Aa=act[::step]; o=np.zeros_like(Aa); c=0
ka=1-np.exp(-step/(.02*sr)); kr=1-np.exp(-step/(.3*sr))
for i,x in enumerate(Aa): c+=(ka if x>c else kr)*(x-c); o[i]=c
duck=np.repeat(o,step)[:N]; rms=np.sqrt(np.mean(mus[mus!=0]**2))+1e-9
mg=10**(-24/20)/rms+(10**(-30/20)/rms-10**(-24/20)/rms)*duck; mg[-sr:]*=np.linspace(1,0,sr)
mix=np.zeros_like(mus)
trim={'flash':0.6,'tick':0.55,'pen':0.5,'swoosh2':1.4,'boom':2.6,'drop':2.1}
cache={}
def get(n):
    if n in cache: return cache[n].copy()
    p=os.path.join(SD,n+'.mp3')
    if not os.path.exists(p): return None
    x=load(p); e=env(x,int(.005*sr)); nz=np.where(e>e.max()*0.02)[0]; x=x[nz[0]:] if len(nz) else x
    if n in trim: x=x[:int(trim[n]*sr)]; f=int(.04*sr); x[-f:]*=np.linspace(1,0,f)[:,None]
    x=x/(np.abs(x).max()+1e-9); cache[n]=x; return x.copy()
for n,t,db,al in json.load(open(CJ)):
    if n=='riser':
        x=get('riser')
        if x is None: continue
        pk=int(np.argmax(env(x,int(.02*sr)))); x=x[max(0,pk-int(2.6*sr)):pk]
    else: x=get(n)
    if x is None: continue
    x=x*10**((db-10)/20); off=int(np.argmax(env(x,int(.01*sr)))) if al=='peak' else (len(x) if al=='end' else 0)
    i=int(t*sr)-off
    if i<0: x=x[-i:]; i=0
    x=x[:max(0,N-i)]; mix[i:i+len(x)]+=x
room=np.clip(0.995-np.abs(vo),0,None); out=vo+np.clip(mix,-room,room)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(sr),'-i','-','-c:a','pcm_s16le',OUT],input=out.astype(np.float32).tobytes())
print('mixed',N/sr,'s')
