const puppeteer = require('puppeteer-core');
const path = require('path');

(async () => {
  const times = process.argv.slice(2).map(Number);
  if (!times.length) {
    console.log('Provide seconds, e.g.: node shot.js 2 8 14 25 42 65 75 113');
    process.exit(1);
  }
  const b = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: ['--no-sandbox', '--allow-file-access-from-files', '--disable-gpu', '--font-render-hinting=none']
  });
  const p = await b.newPage();
  await p.setViewport({ width: 1080, height: 1920 });
  p.on('pageerror', e => console.log('PAGE ERR:', e.message));
  p.on('console', m => { if (m.type() === 'error') console.log('CON ERR:', m.text()); });
  
  const fileUrl = 'file://' + path.resolve(__dirname, 'index.html').replace(/\\/g, '/');
  console.log('Navigating to', fileUrl);
  await p.goto(fileUrl);
  await p.waitForFunction('window.READY === true', { timeout: 60000 });
  console.log('window.READY confirmed!');

  for (const t of times) {
    await p.evaluate(t => window.seek(t), t);
    const outName = `shot_${t.toFixed(1).replace('.', '_')}.jpg`;
    const outPath = path.join(__dirname, outName);
    await p.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
    console.log('Saved', outName, 'at t =', t);
  }
  await b.close();
  console.log('Done screenshots.');
})();
