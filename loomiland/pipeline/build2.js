const fs = require('fs'); const { execSync } = require('child_process');
fs.mkdirSync('out2', { recursive: true });
const only = process.argv[2];
for (const f of fs.readdirSync('eps2').sort()) {
  if (only && !f.startsWith(only)) continue;
  fs.copyFileSync('eps2/' + f, 'lumi2/episode.js');
  execSync(`node render.js lumi2 out2/lumi-${f.replace('.js', '')}.mp4`, { stdio: 'inherit' });
}
