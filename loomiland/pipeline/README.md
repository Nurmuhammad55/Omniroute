# Loomi Land Shorts pipeline

- `lumi/index.html`: the 2D Lumi Short template (GSAP). Each episode is set through `lumi/episode.js` (`window.EP`).
- `episodes.js`: episode configs (color name, hex, hero SVG, 3 items).
- `build.js [slug]`: writes each `episode.js` and renders `out/lumi-<slug>.mp4` through `render.js`.
- `render.js <dir> <out.mp4>`: renders frames with Playwright (Chromium) at 30 fps, then synthesizes music and sound effects with `synth.py` (numpy) and muxes them with ffmpeg.

Setup: `npm i gsap@3.15.0 playwright`, Python 3 with numpy, ffmpeg. Run from this folder: `node build.js`.

## Mixed formats (lumi2)

- `lumi2/index.html` + `lumi2/lib.js`: shared stage, Lumi, and helpers (`say`, `art`, `drop`, `mood`, `jump`, `burst`, `endCard`...). `lumi2/art.js` holds every drawn object (`A.FROG`, `A.CARROT`...).
- `eps2/*.js`: one script per episode (shadow quiz, counting, story, opposites, shapes, New Year).
- `node build2.js [prefix]` renders them to `out2/` (copy `gsap.min.js` and the Baloo fonts from `lumi/` into `lumi2/` first).
