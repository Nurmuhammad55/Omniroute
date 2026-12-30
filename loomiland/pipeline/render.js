// node render.js <dir> <out.mp4> [fps]
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path'); const { execSync } = require('child_process');
(async () => {
  const dir = path.resolve(process.argv[2]), out = path.resolve(process.argv[3]), fps = +(process.argv[4] || 30);
  const fdir = path.join(dir, 'frames'); fs.rmSync(fdir, { recursive: true, force: true }); fs.mkdirSync(fdir);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(dir, 'index.html'), { waitUntil: 'commit' }); await new Promise(r => setTimeout(r, 2500)); console.error('ready', await p.evaluate(() => !!window.__timelines.main));
  const dur = await p.evaluate(() => +document.querySelector('[data-duration]').dataset.duration);
  fs.writeFileSync(path.join(dir, 'events.json'), JSON.stringify(await p.evaluate(() => window.__sfx || [])));
  const n = Math.round(dur * fps);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => { window.__timelines.main.seek(t, false); }, i / fps);
    await p.screenshot({ path: path.join(fdir, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 });
  }
  await b.close();
  execSync(`python3 ${__dirname}/synth.py ${dir}/audio.wav ${dir}/events.json ${dur} ${process.env.MUSIC || ""}`, { stdio: 'inherit' });
  execSync(`ffmpeg -y -loglevel error -framerate ${fps} -i ${fdir}/%05d.jpg -i ${dir}/audio.wav -c:v libx264 -pix_fmt yuv420p -crf 18 -preset medium -c:a aac -b:a 160k -shortest -movflags +faststart ${out}`);
  console.log('done', out, n, 'frames');
})();
