const fs = require('fs'); const { execSync } = require('child_process');
const eps = require('./episodes.js'); fs.mkdirSync('out', { recursive: true });
const only = process.argv[2];
for (const ep of eps) {
  if (only && !ep.slug.startsWith(only)) continue;
  fs.writeFileSync('lumi/episode.js', 'window.EP = ' + JSON.stringify(ep) + ';');
  execSync(`node render.js lumi out/lumi-${ep.slug}.mp4`, { stdio: 'inherit' });
}
