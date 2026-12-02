ElevenLabs-generated premium SFX (sound-generation API). Use this folder first; `../sfx` (synthesized) fills any gaps:
`mkdir sfx_all && cp sfx_premium/*.mp3 sfx_all/ && for f in sfx/*.wav; do b=$(basename $f .wav); [ -f sfx_all/$b.mp3 ] || cp $f sfx_all/; done`
Names: click pop tick ding whoosh whoosh2 swoosh swoosh2 stream drop boom snap riser flash pen typing glitch paper counter chime_win
