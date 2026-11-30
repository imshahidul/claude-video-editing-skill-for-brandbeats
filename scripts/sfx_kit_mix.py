"""Lay SFX Kit sounds onto a voiceover following GUIDE.md: start = moment - sync.at,
level = BASE + under_voiceover_db wherever the sound's body overlaps speech."""
import json,subprocess,re,sys,numpy as np
import os
KIT=os.environ.get('SFX_KIT',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','sfx-kit'))+os.sep; SR=48000; BASE=-3.0
_d=json.load(open(KIT+'sounds.json'))
S={s['id']:s for s in _d['sounds']} if 'sounds' in _d else {k:dict(v,id=k,file=k+'.wav') for k,v in _d.items()}
_cache={}
def load(i):
    if i not in _cache:
        raw=subprocess.run(['ffmpeg','-v','error','-i',KIT+S[i]['file'],'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
        _cache[i]=np.frombuffer(raw,dtype=np.float32).reshape(-1,2)
    return _cache[i]
def speech(vo):
    out=subprocess.run(['ffmpeg','-i',vo,'-af','silencedetect=noise=-35dB:d=0.2','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
    segs=[];cur=0
    for a,b in zip(st,en): segs.append((cur,a)); cur=b
    return segs+[(cur,1e9)]
def build(cues,vo,dur):
    sp=speech(vo); track=np.zeros((int(dur*SR)+SR,2),np.float32); rows=[]
    for c in cues:
        t,i=c[0],c[1]; extra=c[2] if len(c)>2 else 0.0
        s=S[i]; start=t-s['sync']['at']; a=load(i); trim=0
        if start<0: trim=int(-start*SR); start=0
        b0,b1=start+s['timing']['onset'],start+s['timing']['body_end']
        over=any(x<b1 and b0<y for x,y in sp)
        g=BASE+(s['under_voiceover_db'] if over else 0)+extra
        k=int(start*SR); seg=a[trim:]*10**(g/20); n=min(len(seg),len(track)-k)
        if n>0: track[k:k+n]+=seg[:n]
        rows.append((round(t,2),i,round(start,3),round(g,1)))
    return track,rows
def render(cues,vo,video,out,dur):
    track,rows=build(cues,vo,dur)
    track.tofile('/tmp/sfx.f32')
    subprocess.run(['ffmpeg','-v','error','-y','-i',video,'-i',vo,'-f','f32le','-ar',str(SR),'-ac','2','-i','/tmp/sfx.f32',
      '-filter_complex','[1:a]aresample=48000,aformat=channel_layouts=stereo[v];[v][2:a]amix=inputs=2:normalize=0:duration=first,volume=2.5dB,alimiter=limit=0.89:level=false[a]',
      '-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],check=True)
    json.dump(rows,open(out+'.cues.json','w'),ensure_ascii=False,indent=0)
    return rows
