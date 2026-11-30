const puppeteer=require('puppeteer-core');const {spawn}=require('child_process');const fs=require('fs');
(async()=>{const [a,b,out]=[+process.argv[2],+process.argv[3],process.argv[4]];const FPS=30;
const f0=Math.round(a*FPS),f1=Math.round(b*FPS);
const br=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--font-render-hinting=none']});
const p=await br.newPage();await p.setViewport({width:1080,height:1920});
await p.goto('file://'+__dirname+'/index.html');await p.waitForFunction('window.READY',{timeout:120000});
const cdp=await p.target().createCDPSession();
const tmp=out.replace(/\.mp4$/,'.part.mp4');
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r',String(FPS),tmp],{stdio:['pipe','inherit','inherit']});
const t0=Date.now();
for(let f=f0;f<f1;f++){await p.evaluate(t=>window.seek(t),f/FPS);
 const r=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:92});
 if(!ff.stdin.write(Buffer.from(r.data,'base64')))await new Promise(r=>ff.stdin.once('drain',r));
 if((f-f0)%300==0)console.log(out,f-f0,'/',f1-f0,((Date.now()-t0)/1000).toFixed(0)+'s');}
ff.stdin.end();await new Promise(r=>ff.on('close',c=>{if(c===0)fs.renameSync(tmp,out);r()}));await br.close();console.log('done',out);})();
