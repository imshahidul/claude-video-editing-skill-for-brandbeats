import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(__file__),"..","..","scripts")); from sfx_kit_mix import render
W='whoosh-medium-soft';P='pop-medium-in';p='pop-small-in';IN='notification-message-in-soft';OUT='notification-message-out-soft'
c=[]
starts=[8.75,27.05,32.58,41.65,46.75,49.75,60.0,81.12,89.81,99.34,105.57,113.27,123.01,130.72,136.03,145.72,149.83,172.82,178.62,188.62,199.35,202.9,215.6,227.95,239.0,248.5,256.4,261.95,270.85,277.0,280.1]
for k,t in enumerate(starts): c.append((t+0.05,'whoosh-slow-soft' if k%2 else W,-2))
# S1
c+= [(1.25,P),(1.2,'shimmer-short-soft',-4)]+[(3.75+k*.18,p) for k in range(6)]+[(5.7,'swish-medium'),(6.0,'impact-medium-soft'),(7.7,'move-spring',-3)]
# S2 graph
cues2=[9.1,10.4,12.1,14.6,16.9,19.9,21.5,23.5]
steps=['tone-step-1','tone-step-2','tone-step-3','tone-step-4','tone-step-5','tone-step-3','tone-step-4','tone-step-5']
for k,t in enumerate(cues2):
    c.append((t,steps[k],-3)); c.append((t+0.02,P,-2))
    if k: c.append((t+0.1,'whoosh-slow-soft',-4))
c.append((26.0,'whoosh-slow-medium',-2))
# S3
c+=[(29.35+k*.22,p) for k in range(4)]+[(30.3,'data-countup-medium'),(32.3,'data-number-land')]
# S4
c+=[(t+.25,'swish-medium') for t in [32.7,34.0,36.0,37.7]]+[(39.05,'impact-light-firm'),(39.6,IN),(40.2,p),(40.3,'phone-vibrate-table',-2)]
# S5
c+=[(44.0,W),(44.6,'impact-light-firm'),(44.8,'notification-failure-knock',-3)]
# S6 reveal
c+=[(47.15,'riser-1s-soft'),(47.15,'shimmer-medium-bright'),(47.2,'impact-medium-soft',-2)]
# S7
c+=[(50.6,P),(51.3,'swish-medium'),(51.45,'pop-small-out'),(53.2,'appear-materialise',-3),(53.8,'data-countup-medium',-3),(57.4,'reverse-whoosh-medium-soft'),(57.45,'impact-medium-soft'),(57.5,'shimmer-short-bright',-2)]
# S8 chat
c+=[(60.1,IN),(61.45,IN),(62.65,IN),(63.65,'digital-scan-clear'),(66.05,OUT),(71.05,OUT),(72.75,IN),(73.55,OUT),(74.9,'keyboard-typing-steady-medium',-2),(76.5,'keyboard-typing-steady-medium',-2),(77.65,'notification-success-soft'),(78.7,'whoosh-slow-soft'),(79.3,P),(79.4,'money-coin-drop',-3)]
# S10 stock
c+=[(81.7,W,-3),(82.4,'data-decrease-medium'),(83.95,'notification-error-soft'),(85.05,IN),(86.65,P)]
# S11 analytics
c+=[(90.4,'data-chart-reveal'),(92.3,'swish-medium'),(93.3,'swish-medium'),(94.6,'data-bar-grow'),(95.1,'data-countup-medium'),(96.7,'data-number-land'),(96.8,'whoosh-slow-soft',-2),(96.65,'shimmer-short-soft')]
# S12
c+=[(101.0,'swish-medium'),(102.7,'reverse-whoosh-short-soft'),(104.2,'shimmer-short-soft')]
# S13 ads
c+=[(106.2,'data-countup-medium'),(107.0,'data-chart-reveal'),(108.4,'notification-failure-knock'),(109.2,'data-number-land'),(109.55,P),(110.7,'digital-denied',-3)]
# S14 insights
c+=[(t,P) for t in [113.45,115.05,117.25,119.05]]+[(116.5,'click-mouse-medium'),(117.5,'data-chart-reveal'),(118.45,'notification-error-soft')]
# S15 hub
c+=[(123.35,'impact-light-firm')]+[(123.65+k*.15,p) for k in range(6)]+[(124.4,'digital-process-clear'),(126.7,W),(127.25,'notification-success-soft')]
# S16 AI orb
c+=[(130.85,'impact-medium-soft'),(130.9,'shimmer-medium-bright'),(133.2,'digital-scan-clear',-2)]
# S17 permissions
c+=[(136.95+k*.45,'click-toggle-on-medium') for k in range(3)]+[(138.5,'click-button-medium'),(138.85,'click-button-medium'),(140.3,'whoosh-slow-soft'),(143.0,'click-mouse-medium'),(143.2,'notification-success-chime')]
# S18
c+=[(146.7,'impact-light-firm'),(147.85,'impact-medium-soft'),(147.9,'shimmer-short-bright')]
# S19-21 channels
c+=[(151.45,P)]
for k,t in enumerate([153.5,154.9,155.8,156.8,157.6,158.9,159.8,160.9]): c.append((t+.05,['tone-step-1','tone-step-2','tone-step-3','tone-step-4','tone-step-5','tone-step-3','tone-step-4','tone-step-5'][k],-3)); c.append((t+.05,p))
c+=[(162.0,'notification-error-soft'),(162.5,'digital-glitch-clear'),(163.4,'digital-glitch-clear'),(164.3,'phone-vibrate-table',-2),(165.5,'digital-glitch-clear'),(167.95,'reverse-whoosh-medium-soft'),(167.4,'impact-medium-soft'),(168.0,'shimmer-medium-bright')]
# S22 storefront
c+=[(173.3,'whoosh-slow-soft'),(173.2,'data-countup-medium',-3),(174.5,'shimmer-short-soft')]+[(t+.02,p) for t in [174.8,176.1,176.35,176.8,177.6]]
# S23 orders
c+=[(t,P) for t in [178.85,181.35,182.25]]+[(t+.4,'swish-medium') for t in [179.2,182.4,183.6]]+[(t+.1,IN) for t in [179.9,183.0,184.2]]+[(185.65,'notification-success-soft')]
# S24 features
c+=[(t+.03,p) for t in [188.6,189.6,190.8,192.4,193.4,194.8,195.3,195.6]]+[(190.2,'swish-medium',-3),(190.85,'notification-error-soft',-2),(197.25,'shimmer-medium-bright'),(197.65,P)]
# S25
c+=[(199.9,W),(200.35,p),(201.65,'impact-medium-soft')]
# S26 funnel
c+=[(t,'transform-grow',-2) for t in [203.1,206.1,207.5,208.8,210.1]]+[(210.85,P),(211.9,'reverse-whoosh-short-soft'),(212.0,p),(214.1,'move-spin',-2),(214.2,'notification-failure-knock')]
# S27
c+=[(215.7,'impact-light-firm'),(215.7,'shimmer-medium-bright'),(217.85,P),(220.9,'swish-medium')]
import math
eio=lambda x:4*x**3 if x<.5 else 1-(-2*x+2)**3/2
for k in range(5):
    y=k/4.05; lo,hi=0,1
    for _ in range(40):
        m=(lo+hi)/2; lo,hi=(m,hi) if eio(m)<y else (lo,m)
    c.append((223.4+lo*4.2+.05,['tone-step-1','tone-step-2','tone-step-3','tone-step-4','tone-step-5'][k],-2))
c.append((225.5,'whoosh-slow-soft',-4))
# S28 categories
c+=[(t+.1,P) for t in [227.95,229.6,230.7,231.9]]+[(235.05+k*.15,p) for k in range(4)]
# S29 lifecycle
for k,t in enumerate([239.0,240.5,241.7,242.4,243.3,244.2,245.7]): c.append((t,['tone-step-1','tone-step-2','tone-step-3','tone-step-4','tone-step-5','tone-step-4','tone-step-5'][k],-2))
c.append((245.75,'shimmer-short-soft'))
# S30
c+=[(248.85+k*.4,'foley-paper-touch') for k in range(3)]+[(253.0,'reverse-whoosh-medium-soft'),(253.05,'impact-light-firm'),(253.2,'data-countup-medium')]
# S31
c+=[(256.5,'shimmer-medium-bright'),(259.2,W),(260.6,'impact-medium-soft'),(260.65,'foley-paper-touch')]
# S32
c+=[(262.6,W),(262.6,'tone-step-1',-2),(266.4,W),(266.4,'tone-step-3',-2),(268.7,W),(268.7,'tone-step-5',-2)]
# S33
for t in [271.9,274.3,275.5]: c+=[(t,'writing-pen-tick'),(t+.05,'notification-success-soft',-3)]
# S34-35
c+=[(279.4,'riser-2s-soft',-2),(280.65,'sting-warm-short',0)]
if __name__=='__main__':
    # usage: python sfx_cues.py voiceover.mp3 silent_video.mp4 out.mp4
    rows=render(c,sys.argv[1],sys.argv[2],sys.argv[3],284)
print(len(rows),'cues')
