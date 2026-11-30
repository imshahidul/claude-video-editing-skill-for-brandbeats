import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(__file__),"..","..","scripts")); from sfx_kit_mix import render
W='whoosh-medium-soft';P='pop-medium-in';p='pop-small-in';IN='notification-message-in-soft';OUT='notification-message-out-soft'
c=[]
starts=[1.62,10.9,12.85,23.9,25.2,35.0,38.45,44.45,48.55,54.9,64.35,73.2,90.6,100.0,101.6,110.45,120.25,131.2,136.05,145.4,153.15]
for k,t in enumerate(starts): c.append((t+.05,'whoosh-slow-soft' if k%2 else W,-2))
# water memes: glass fills, image lands, glass clinks
for t0,n in [(0,1),(10.9,2),(23.9,3),(35.0,3)]:
    c+=[(t0+.02,'impact-light-firm'),(t0+.05,'transform-fill',0),(t0+.6,'foley-glass-touch',0),(t0+.3,p)]
c+=[(36.65,'impact-light-firm')]
# questions
c+=[(2.05,p)]+[(t,IN,-1) for t in [2.6,4.0,5.4,6.4,6.9,7.4,7.9,8.4]]+[(8.95,P),(9.0,'data-decrease-medium')]
# tracking / fake
c+=[(13.4,W),(13.5,'data-chart-reveal'),(14.45,'notification-error-soft',-2)]+[(16.95+k*.2,p) for k in range(4)]+[(18.4,'digital-glitch-clear',-2)]
c+=[(20.45,P)]+[(20.8+k*.7+.4,'swish-medium') for k in range(3)]+[(21.8+k*.7+.4,'notification-failure-knock',-3) for k in range(3)]+[(21.8,'data-decrease-medium')]
# overload stack
c+=[(t+.45,'impact-medium-soft') for t in [25.4,27.7,29.3,31.0]]+[(31.85,'notification-error-soft'),(32.3,'phone-vibrate-table',-2)]
# reveal
c+=[(42.0,'riser-1s-soft'),(42.0,'shimmer-medium-bright'),(42.05,'impact-medium-soft',-2)]
# modules
c+=[(45.35,'whoosh-slow-soft'),(45.6,'impact-light-firm'),(46.65,P)]
# website + events
c+=[(49.1,'whoosh-slow-soft'),(49.5,'swish-medium')]+[(t,s,-2) for t,s in zip([49.6,50.4,51.3,52.2,53.0],['tone-step-1','tone-step-2','tone-step-3','tone-step-4','tone-step-5'])]
# ad platforms
c+=[(t+.03,P) for t in [56.0,56.8,57.6,58.4,59.1,60.0]]+[(60.85,'impact-medium-soft'),(61.0,'digital-process-clear')]
# server-side
c+=[(65.2,W),(65.85,p),(68.3,'swish-medium'),(68.4,'data-countup-short'),(69.1,'money-coin-drop',-3),(70.1,'swish-medium'),(70.65,'notification-failure-knock'),(71.3,'money-register',-2)]
# features panels
for k,t in enumerate([73.4,76.8,80.2,83.6,87.0]):
    if k: c.append((t+.1,W,-2))
    c.append((t+.4,['tone-step-1','tone-step-2','tone-step-3','tone-step-4','tone-step-5'][k],-2))
c+=[(73.9,p),(77.95,'shimmer-short-soft'),(78.65,'digital-denied'),(81.6,'digital-scan-clear',-2),(82.9,'digital-denied',-3),(84.4,'keyboard-typing-steady-medium',-2),(86.2,'click-button-medium'),(86.45,'notification-success-soft')]
c+=[(87.5,'swish-medium')]+[(88.3+k*.55,'click-mouse-medium') for k in range(3)]+[(88.32+k*.55,'click-toggle-on-medium',-2) for k in range(3)]
# courier status
for k,t in enumerate([91.2,92.6,94.0,95.4]): c+=[(t-.3,'swish-medium',-4),(t,['tone-step-2','tone-step-3','tone-step-4','tone-step-5'][k],-2)]
c+=[(95.45,'notification-success-chime'),(96.65,P)]
# shudhu ki tai
c+=[(100.15,'impact-medium-soft'),(100.2,'shimmer-short-bright',-2)]
# inbox
c+=[(102.2+k*.35,p) for k in range(4)]+[(103.7,W)]+[(104.35+k*.45,'swish-medium',-4) for k in range(6)]+[(104.65+k*.5,IN) for k in range(4)]
# AI replies
c+=[(111.0,'shimmer-medium-bright'),(112.3,W),(112.65,IN),(113.65,OUT),(115.85,IN),(116.0,'notification-success-soft',-2)]+[(t,s,-2) for t,s in zip([113.8,115.1,116.3,117.2,118.3],['tone-step-1','tone-step-2','tone-step-3','tone-step-4','tone-step-5'])]
# handoff
c+=[(120.9,W),(123.05,'digital-scan-clear'),(125.5,'swish-medium'),(126.1,'whoosh-slow-soft'),(126.6,'phone-vibrate-table',-3),(126.65,'notification-success-soft',-2)]
# not just
c+=[(132.4,'swish-medium'),(132.45,'notification-failure-knock',-3),(135.0,'swish-medium'),(135.05,'notification-failure-knock',-3),(135.15,'shimmer-short-soft')]
# all together
c+=[(t,p) for t in [136.3,137.1,137.6,138.3,139.1,139.9]]+[(141.0,'reverse-whoosh-medium-soft'),(141.35,'impact-medium-soft'),(141.4,'shimmer-medium-bright')]
# comment CTA
c+=[(146.7,W),(149.0,'swish-medium')]+[(149.25+k*.45,IN) for k in range(3)]+[(150.8,'keyboard-typing-steady-medium',-2)]
# end
c+=[(154.0,'data-countup-medium'),(156.0,'data-number-land'),(155.7,'sting-warm-short',0)]
if __name__=='__main__':
    # usage: python sfx_cues.py voiceover.mp3 silent_video.mp4 out.mp4
    rows=render(c,sys.argv[1],sys.argv[2],sys.argv[3],158.2)
    print(len(rows),"cues")
