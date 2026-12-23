// Shared helpers for Lumi Shorts. An episode script sets window.DUR and builds its scenes with these.
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
const SFX = []; window.__sfx = SFX;
const scene = document.getElementById("scene");
const fxLayer = document.getElementById("fx");
let DUR = 17;
let _id = 0;
const uid = p => p + (++_id);

let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const sfx = (t, k, p = 1) => SFX.push([t, k, p]);
const talk = (t, n = 2, open = 16) => tl.fromTo("#mouth-open", { attr: { ry: 0 } }, { attr: { ry: open }, duration: 0.11, yoyo: true, repeat: n * 2 - 1, ease: "sine.inOut" }, t);
const squash = t => tl.fromTo("#lumi-wrap", { scaleX: 1.15, scaleY: 0.85, transformOrigin: "50% 100%" }, { scaleX: 1, scaleY: 1, duration: 0.35, ease: "elastic.out(1,0.4)" }, t);
const look = (t, x, y, d = 0.25) => tl.to("#pupils", { x, y, duration: d, ease: "power2.out" }, t);
const wave = (t, n = 3) => tl.fromTo("#arm-r", { rotation: 0, svgOrigin: "410 340" }, { rotation: -55, svgOrigin: "410 340", duration: 0.18, yoyo: true, repeat: n * 2 - 1, ease: "sine.inOut" }, t);
const pop = (sel, t, ease = "back.out(2.2)") => tl.fromTo(sel, { scale: 0, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 0.45, ease }, t);
const hide = (sel, t, d = 0.3) => tl.to(sel, { opacity: 0, scale: 0.6, duration: d, ease: "power2.in" }, t);
const jump = (t, h = 160, n = 1) => {
  for (let i = 0; i < n; i++) {
    const s = t + i * 0.7;
    tl.fromTo("#lumi-wrap", { y: 0 }, { y: -h, duration: 0.3, ease: "power2.out", yoyo: true, repeat: 1 }, s);
    squash(s + 0.6); sfx(s, "boing", 1.15);
  }
};

function el(html) {
  const d = document.createElement("div"); d.innerHTML = html.trim();
  const node = d.firstChild; scene.appendChild(node); return node;
}
// an SVG drawn in a 100x100 box, placed at (x, y) with the given pixel size
function art(inner, x, y, size = 300, extra = "") {
  const id = uid("art");
  el(`<svg id="${id}" class="abs hide" style="left:${x}px;top:${y}px;${extra}" width="${size}" height="${size}" viewBox="0 0 100 100" overflow="visible">${inner}</svg>`);
  return "#" + id;
}
function label(text, cx, y, w = 360) {
  const id = uid("lb");
  el(`<div id="${id}" class="abs label" style="left:${cx - w / 2}px;top:${y}px;width:${w}px">${text}</div>`);
  return "#" + id;
}
// caption at the top of the frame
function say(t, html, dur = 2, size = 96) {
  const id = uid("say");
  el(`<div id="${id}" class="abs say" style="font-size:${size}px">${html}</div>`);
  tl.fromTo("#" + id, { scale: 0.6, opacity: 0, y: 30 }, { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: "back.out(2)" }, t);
  sfx(t, "pop", 1.05);
  if (dur) tl.to("#" + id, { opacity: 0, y: -40, duration: 0.3 }, t + dur);
  return "#" + id;
}
// a giant word or number in the middle
function bigText(t, text, color, size = 240, y = 600, dur = 1.5) {
  const id = uid("big");
  el(`<div id="${id}" class="abs big hide" style="left:0;width:1080px;top:${y}px;font-size:${size}px;color:${color}">${text}</div>`);
  pop("#" + id, t, "back.out(3)");
  if (dur) hide("#" + id, t + dur);
  return "#" + id;
}
function makeFx(n, x0, y0, w, h, chars, sizeMin = 36, sizeVar = 44) {
  const arr = [];
  for (let i = 0; i < n; i++) {
    const s = document.createElement("div"); s.className = "abs"; s.style.opacity = 0;
    s.textContent = chars[i % chars.length];
    s.style.left = (x0 + rnd() * w) + "px"; s.style.top = (y0 + rnd() * h) + "px";
    s.style.fontSize = (sizeMin + rnd() * sizeVar) + "px"; fxLayer.appendChild(s); arr.push(s);
  }
  return arr;
}
function burst(t, x, y, chars = ["⭐", "✨"], n = 6, r = 170) {
  const st = makeFx(n, x - 30, y - 30, 60, 60, chars);
  st.forEach((s, i) => {
    const a = i / st.length * Math.PI * 2;
    tl.fromTo(s, { x: 0, y: 0, scale: 0.2, opacity: 0 }, { opacity: 1, duration: 0.01 }, t)
      .to(s, { x: Math.cos(a) * r, y: Math.sin(a) * r, scale: 1, opacity: 0, duration: 0.7, ease: "power2.out" }, t + 0.01);
  });
}
function sparkleRain(t, dur = 1.6) {
  const sp = makeFx(14, 120, 560, 840, 900, ["✨", "✨", "💖"]);
  sp.forEach((s, i) => {
    tl.fromTo(s, { scale: 0, opacity: 0 }, { scale: 1.2, opacity: 1, duration: 0.3, ease: "back.out(3)" }, t + i * 0.06)
      .to(s, { opacity: 0, y: -90, duration: 0.6 }, t + dur + i * 0.04);
  });
  sfx(t, "sparkle");
}
function drop(sel, t, from = -600) {
  tl.fromTo(sel, { y: from, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "bounce.out" }, t);
  sfx(t + 0.35, "pop", 0.9);
}
function mood(t, m) {
  const sad = m === "sad";
  tl.to("#mouth-sad", { opacity: sad ? 1 : 0, duration: 0.15 }, t)
    .to("#mouth", { opacity: sad ? 0 : 1, duration: 0.15 }, t)
    .to("#brows", { opacity: m === "think" ? 1 : 0, duration: 0.15 }, t);
  if (sad) tl.fromTo("#tear", { opacity: 1, y: 0 }, { opacity: 0, y: 90, duration: 1.1, ease: "power1.in" }, t + 0.2);
  if (m === "think") look(t, 18, -18);
  if (m === "happy") look(t, 0, 0);
}
function enter(t = 0) {
  tl.fromTo("#lumi-wrap", { y: -1300 }, { y: 0, duration: 0.6, ease: "power2.in" }, t); sfx(t + 0.05, "whoosh");
  squash(t + 0.6); sfx(t + 0.6, "boing");
  wave(t + 0.9, 2); talk(t + 0.9, 2);
}
function endCard(t, html) {
  say(t, html, 0, 92);
  pop("#sub", t + 0.5); sfx(t + 0.5, "pop", 0.9);
  tl.fromTo("#tap", { x: 120, y: 120, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }, t + 0.9);
  tl.fromTo("#sub", { scale: 1 }, { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 }, t + 1.35); sfx(t + 1.35, "click"); sfx(t + 1.4, "sparkle", 1.2);
  tl.fromTo("#tap", { scale: 1 }, { scale: 0.85, duration: 0.1, yoyo: true, repeat: 1 }, t + 1.35);
  wave(t + 0.2, 4); talk(t + 0.2, 3);
}
function finish() {
  const D = DUR;
  document.getElementById("stage").dataset.duration = D;
  tl.fromTo("#rays", { rotation: 0, svgOrigin: "0 0" }, { rotation: 90, svgOrigin: "0 0", duration: D, ease: "none" }, 0);
  tl.fromTo("#cloud1", { x: -30 }, { x: 120, duration: D, ease: "none" }, 0);
  tl.fromTo("#cloud2", { x: 40 }, { x: -110, duration: D, ease: "none" }, 0);
  ["#fl1", "#fl2", "#fl3"].forEach((f, i) => {
    for (let t = i * 0.3; t < D; t += 2) tl.fromTo(f, { rotation: -6, transformOrigin: "50% 100%" }, { rotation: 6, duration: 1, yoyo: true, repeat: 1, ease: "sine.inOut" }, t);
  });
  for (let t = 1; t < D; t += 1.1) tl.fromTo("#lumi-body", { y: 0 }, { y: -16, duration: 0.55, ease: "sine.inOut", yoyo: true, repeat: 1 }, t);
  for (let t = 2.3; t < D; t += 3.3) tl.fromTo("#eyes", { scaleY: 1, svgOrigin: "250 320" }, { scaleY: 0.1, svgOrigin: "250 320", duration: 0.07, yoyo: true, repeat: 1 }, t);
  for (let t = 1.4; t < D; t += 5.5) {
    tl.fromTo("#ear-l", { rotation: 0, svgOrigin: "160 210" }, { rotation: -14, svgOrigin: "160 210", duration: 0.18, yoyo: true, repeat: 3 }, t);
    tl.fromTo("#ear-r", { rotation: 0, svgOrigin: "340 210" }, { rotation: 14, svgOrigin: "340 210", duration: 0.18, yoyo: true, repeat: 3 }, t);
  }
  tl.to({}, { duration: D }, 0);
  window.__timelines.main = tl;
}
