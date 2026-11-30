import json,shutil,os
from mix import build,S,KIT
W='whoosh-medium-soft';P='pop-medium-in';p='pop-small-in';IN='notification-message-in-soft';OUT='notification-message-out-soft'
c=[]
CUTS=[12.35,16.13,19.37,30.35,40.6,44.97,54.57,62.08,65.15,74.41,80.64,90.53,104.28,109.76,116.73]
for k,t in enumerate(CUTS): c.append((t+.23,'whoosh-slow-soft' if k%2 else W,-2))
# S1 checkout drop-off
c+=[(0.5,'whoosh-slow-soft'),(3.35,p),(4.95,W,-2),(5.0,'keyboard-typing-steady-medium',-3),(6.6,'keyboard-typing-steady-medium',-3),(5.25,'notification-success-soft',-3),(7.25,p),(9.85,'notification-error-soft'),(10.1,'digital-power-down',-1),(10.4,'impact-light-firm')]
# S2 ten people
c+=[(12.62+i*.07,p,-2) for i in range(10)]+[(14.4,P),(14.5,'notification-error-soft',-2),(15.3,'whoosh-fast-soft')]
# S3 radar
c+=[(16.3,'digital-scan-clear'),(17.3,'digital-scan-clear',-3),(18.3,'digital-scan-clear',-5),(16.45,p),(16.7,p)]
# S4 reasons
c+=[(t+.3,W) for t in [19.5,22.75,24.8]]+[(19.8,'digital-glitch-clear',-3),(23.0,'move-spring',-4),(25.1,'notification-success-soft',-3),(27.35,P),(28.65,'impact-medium-soft'),(28.7,'notification-failure-knock')]
# S5 lost
c+=[(30.85,p),(32.7,'appear-poof'),(33.6,'impact-deep-hard'),(35.7,W),(36.65,p),(36.7,'digital-denied',-3)]
# S6 caught
c+=[(41.9,'zip-in-medium'),(41.95,'impact-light-firm'),(42.0,'shimmer-short-bright'),(42.65,P)]
# S7 captured
c+=[(45.25,'notification-success-soft'),(47.55,'notification-success-soft'),(49.45,'notification-error-soft'),(52.2,'whoosh-slow-soft'),(52.35,IN),(52.0,'tone-step-3',-3)]
# S8 who/what/where
c+=[(55.1,W),(54.95,p),(58.65,p),(60.65,p),(58.7,'shimmer-short-soft',-2),(60.7,'shimmer-short-soft',-2)]
# S9 HUNT
c+=[(63.3,'move-zoom-in'),(63.1,'cinematic-drum-big',-2),(63.35,'digital-decrypt',-2)]
# S10 reach out
c+=[(65.6,W,-2)]+[(66.35+i*.2,p) for i in range(3)]+[(68.8,'click-mouse-medium'),(69.6,'whoosh-slow-soft'),(70.1,'keyboard-typing-steady-medium',-3),(71.65,'keyboard-typing-steady-medium',-3),(73.45,OUT)]
# S11 AI completes
c+=[(75.45,IN),(76.45,OUT),(77.65,IN),(78.45,'notification-success-chime'),(78.65,'money-register',-1)]
# S12
c+=[(81.6,W),(81.8,'data-countup-medium'),(83.0,'data-number-land'),(84.9,W),(86.5,'whoosh-slow-soft',-2),(87.4,'impact-light-firm'),(87.45,'money-coin-drop',-3)]
# S13 100 dots
c+=[(90.9,'digital-process-clear'),(91.9,'digital-process-clear',-3),(93.25,P),(93.35,'shimmer-short-soft'),(98.3,'data-countup-medium'),(100.1,'data-number-land'),(101.2,'whoosh-slow-soft'),(101.9,'notification-failure-knock',-3)]
# S14
c+=[(104.45,P),(105.1,W),(107.4,'whoosh-slow-soft'),(107.45,'impact-medium-soft'),(107.5,'shimmer-medium-bright',-2)]
# S15 comments
c+=[(110.7,W)]+[(t+.1,IN) for t in [112.2,112.8,113.4]]+[(114.3+i/6,'click-tap-medium') for i in range(4)]+[(114.75,'impact-medium-soft'),(114.8,'shimmer-short-bright',-2)]
# S16 end
c+=[(118.7,'sting-warm-short',0)]
track,rows=build(c,'/home/claude/vo3.mp3',122.1)
os.makedirs('/home/claude/rm/public/sfx',exist_ok=True)
out=[]
for (t,i,start,g) in rows:
    shutil.copy(KIT+S[i]['file'],f'/home/claude/rm/public/sfx/{i}.wav')
    out.append({'moment':t,'sound':i,'start':start,'db':g})
json.dump(out,open('/home/claude/rm/src/sfx-cues.json','w'),indent=1)
print(len(out),len(set(r[1] for r in rows)))
