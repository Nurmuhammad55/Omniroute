const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch();
 for (const [f, w, h] of [['avatar', 800, 800], ['banner', 2560, 1440]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto('file://' + path.resolve('brand/' + f + '.html'), { waitUntil: 'commit' }); await p.evaluate(async () => { await document.fonts.load('800 100px "Baloo 2"'); }); await new Promise(r => setTimeout(r, 800)); console.error(f, await p.evaluate(() => document.fonts.check('800 100px "Baloo 2"')));
  await p.screenshot({ path: 'brand/loomiland-' + f + '.png' }); }
 await b.close(); })();
