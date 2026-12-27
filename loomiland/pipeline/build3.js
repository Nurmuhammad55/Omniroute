const fs = require('fs'); const { execSync } = require('child_process');
fs.mkdirSync('out3', { recursive: true });
const only = process.argv[2], pre = fs.readFileSync('eps3/_pre.js', 'utf8');
for (const f of fs.readdirSync('eps3').filter(f => /^\d/.test(f)).sort()) {
  if (only && !f.startsWith(only)) continue;
  fs.writeFileSync('lumi2/episode.js', pre + '\n' + fs.readFileSync('eps3/' + f, 'utf8'));
  execSync(`node render.js lumi2 out3/lumi-${f.replace('.js', '')}.mp4`, { stdio: 'inherit' });
}
