"""Find when each sentence of a Bangla script is spoken in a voiceover, without speech recognition.
Whisper mis-detects these ElevenLabs Bangla voices, so we estimate each sentence's end from its
character count and snap every boundary to a real pause with dynamic programming.
Usage: python scripts/align_voiceover.py script.txt voiceover.mp3 > align.json"""
import re,subprocess,json,sys
txt=open(sys.argv[1],encoding='utf-8').read().strip(); vo=sys.argv[2]
T=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',vo],capture_output=True,text=True).stdout)
sents=[s.strip() for s in re.split(r'(?<=[।?!])\s+',txt) if s.strip()]
out=subprocess.run(['ffmpeg','-i',vo,'-af','silencedetect=noise=-35dB:d=0.18','-f','null','-'],capture_output=True,text=True).stderr
P=list(zip([float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)],[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]))
speech=[];cur=0
for a,b in P: speech.append((cur,a)); cur=b
speech.append((cur,T)); tot=sum(b-a for a,b in speech)
w=lambda s:len(re.sub(r'\s','',s)); W=sum(map(w,sents))
def s2t(x):
    for a,b in speech:
        if x<=b-a: return a+x
        x-=b-a
    return T
est=[];c=0
for s in sents[:-1]: c+=w(s); est.append(s2t(c/W*tot))
n,m=len(est),len(P);INF=1e18
dp=[[INF]*m for _ in range(n)];bk=[[0]*m for _ in range(n)]
for j in range(m): dp[0][j]=(P[j][0]-est[0])**2
for i in range(1,n):
    best,bj=INF,0
    for j in range(m):
        if j>0 and dp[i-1][j-1]<best: best,bj=dp[i-1][j-1],j-1
        dp[i][j]=best+(P[j][0]-est[i])**2; bk[i][j]=bj
j=min(range(m),key=lambda j:dp[n-1][j]);idx=[0]*n
for i in range(n-1,-1,-1): idx[i]=j; j=bk[i][j]
starts=[0]+[P[k][1] for k in idx]; ends=[P[k][0] for k in idx]+[T]
res=[{'start':round(starts[i],2),'end':round(ends[i],2),'text':s} for i,s in enumerate(sents)]
for r in res: print(f"{r['start']:7.2f}-{r['end']:7.2f}  {r['text'][:60]}",file=sys.stderr)
print(json.dumps(res,ensure_ascii=False,indent=1))
