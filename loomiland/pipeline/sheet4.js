// node sheet4.js <episode> <out.jpg> t1 t2 ...
const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
(async () => {
  const [f, out, ...ts] = process.argv.slice(2);
  fs.writeFileSync('lumi3/episode.js', fs.readFileSync('eps4/_pre.js', 'utf8') + '\n' + fs.readFileSync('eps4/_rig.js', 'utf8') + '\n' + fs.readFileSync(f, 'utf8'));
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + process.cwd() + '/lumi3/index.html', { waitUntil: 'commit' }); await new Promise(r => setTimeout(r, 2500));
  if (errs.length) console.log('ERR', errs);
  const list = [];
  for (const t of ts) { await p.evaluate(t => { window.__timelines.main.seek(t, false); }, +t); const fp = `shots/q_${t}.jpg`; await p.screenshot({ path: fp, type: 'jpeg', quality: 70 }); list.push(fp); }
  await b.close();
  execSync(`ffmpeg -y -loglevel error ${list.map(x => '-i ' + x).join(' ')} -filter_complex "${list.map((_, i) => `[${i}]scale=270:480[v${i}]`).join(';')};${list.map((_, i) => `[v${i}]`).join('')}hstack=${list.length}" ${out}`);
  console.log('ok');
})();
