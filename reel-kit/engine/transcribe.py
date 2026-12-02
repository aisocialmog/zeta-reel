import json,sys,numpy as np,subprocess
from faster_whisper import WhisperModel
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
m=WhisperModel('medium',device='cpu',compute_type='int8')
seg,info=m.transcribe(a,language=sys.argv[3] if len(sys.argv)>3 else None,word_timestamps=True,vad_filter=True,condition_on_previous_text=False,beam_size=5)
print(info.language,info.language_probability)
W=[[round(w.start,2),round(w.end,2),w.word.strip()] for s in seg for w in s.words]
json.dump(W,open(sys.argv[2],'w'),ensure_ascii=False)
print(' '.join(f"{w[0]}:{w[2]}" for w in W))
