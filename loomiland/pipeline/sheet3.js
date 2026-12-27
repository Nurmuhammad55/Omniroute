// node sheet3.js <episode-file> <out.jpg> t1 t2 ...
const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
(async () => {
  const [f, out, ...ts] = process.argv.slice(2);
  fs.writeFileSync('lumi2/episode.js', fs.readFileSync('eps3/_pre.js', 'utf8') + '\n' + fs.readFileSync(f, 'utf8'));
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + process.cwd() + '/lumi2/index.html', { waitUntil: 'commit' }); await new Promise(r => setTimeout(r, 2500));
  if (errs.length) console.log('ERR', errs);
  fs.mkdirSync('shots', { recursive: true }); const list = [];
  for (const t of ts) { await p.evaluate(t => { window.__timelines.main.seek(t, false); }, +t); const fp = `shots/s_${t}.jpg`; await p.screenshot({ path: fp, type: 'jpeg', quality: 70 }); list.push(fp); }
  await b.close();
  execSync(`ffmpeg -y -loglevel error ${list.map(x => '-i ' + x).join(' ')} -filter_complex "${list.map((_, i) => `[${i}]scale=270:480[v${i}]`).join(';')};${list.map((_, i) => `[v${i}]`).join('')}hstack=${list.length}" ${out}`);
  console.log('ok', out);
})();
