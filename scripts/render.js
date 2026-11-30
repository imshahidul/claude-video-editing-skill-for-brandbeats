const puppeteer = require('puppeteer-core');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

(async () => {
  const startSec = +process.argv[2] || 0;
  const endSec = +process.argv[3] || 122.04;
  const outVisual = path.resolve(__dirname, 'visual_temp.mp4');
  const finalVideo = path.resolve(__dirname, '..', 'Brand_Beats_OS_Customer_Hunt.mp4');
  const audioFile = path.resolve(__dirname, 'voiceover.mp3');

  const FPS = 30;
  const f0 = Math.round(startSec * FPS);
  const f1 = Math.round(endSec * FPS);
  const totalFrames = f1 - f0;

  console.log(`[Render] Frames ${f0} to ${f1} (${totalFrames} frames, ~${(endSec - startSec).toFixed(1)}s)`);

  const br = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: [
      '--no-sandbox',
      '--allow-file-access-from-files',
      '--font-render-hinting=none',
      '--disable-gpu',
      '--force-device-scale-factor=1'
    ]
  });

  const p = await br.newPage();
  await p.setViewport({ width: 1080, height: 1920 });
  
  const fileUrl = 'file://' + path.resolve(__dirname, 'index.html').replace(/\\/g, '/');
  console.log('[Render] Loading:', fileUrl);
  await p.goto(fileUrl);
  await p.waitForFunction('window.READY === true', { timeout: 60000 });
  console.log('[Render] index.html READY!');

  const cdp = await p.target().createCDPSession();

  // FFmpeg video pipe process
  const ffArgs = [
    '-y',
    '-v', 'error',
    '-f', 'image2pipe',
    '-framerate', String(FPS),
    '-c:v', 'mjpeg',
    '-i', '-',
    '-c:v', 'libx264',
    '-preset', 'veryfast',
    '-crf', '18',
    '-pix_fmt', 'yuv420p',
    '-r', String(FPS),
    outVisual
  ];

  const ff = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'inherit', 'inherit'] });
  ff.on('error', err => console.error('[FFmpeg Error]', err));

  const t0 = Date.now();
  console.log('[Render] Starting frame capture...');

  for (let f = f0; f < f1; f++) {
    const t = f / FPS;
    await p.evaluate(time => window.seek(time), t);
    const shot = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
    const buf = Buffer.from(shot.data, 'base64');
    
    if (!ff.stdin.write(buf)) {
      await new Promise(r => ff.stdin.once('drain', r));
    }

    if ((f - f0) % 150 === 0 || f === f1 - 1) {
      const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
      const pct = (((f - f0 + 1) / totalFrames) * 100).toFixed(1);
      console.log(`[Render] Frame ${f - f0 + 1}/${totalFrames} (${pct}%) in ${elapsed}s`);
    }
  }

  ff.stdin.end();

  await new Promise(resolve => {
    ff.on('close', code => {
      console.log(`[Render] Video encoding finished with code ${code}`);
      resolve();
    });
  });

  await br.close();

  // Now merge with audio
  console.log('[Render] Merging with audio:', audioFile);
  const mergeArgs = [
    '-y',
    '-i', outVisual,
    '-i', audioFile,
    '-map', '0:v',
    '-map', '1:a',
    '-c:v', 'copy',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    finalVideo
  ];

  const mergeProc = spawn('ffmpeg', mergeArgs, { stdio: 'inherit' });
  await new Promise(resolve => {
    mergeProc.on('close', code => {
      console.log(`[Render] Final master video merged: ${finalVideo}`);
      if (fs.existsSync(outVisual)) {
        try { fs.unlinkSync(outVisual); } catch(e){}
      }
      resolve();
    });
  });

  console.log('[Render] COMPLETE! Output:', finalVideo);
})();
