#!/usr/bin/env python3
"""Word timestamps for a Hinglish talking-head video.
usage: python3 transcribe.py MEDIA words.json ["optional prompt with key terms"]
Needs: pip install --break-system-packages faster-whisper"""
import json,subprocess,sys,numpy as np
from faster_whisper import WhisperModel
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
prompt=sys.argv[3] if len(sys.argv)>3 else "Class 10 CBSE boards, NCERT, PYQ, sample paper, SQP, one shot, notes, comment, DM."
m=WhisperModel('medium',device='cpu',compute_type='int8')
seg,_=m.transcribe(a,language='hi',word_timestamps=True,initial_prompt=prompt,vad_filter=False)
W=[[round(w.start,2),round(w.end,2),w.word.strip()] for s in seg for w in s.words]
json.dump(W,open(sys.argv[2],'w'))
print(' '.join(f"{w[0]}:{w[2]}" for w in W))
