// "Put your finger here" format helpers (week 3+ style).
let FX0 = 300, FY0 = 830; // finger box top-left on stage
const FINGER = (dashed) => `<path d="M85 10 H840 V160 H85 A75 75 0 0 1 85 10Z" ${dashed
  ? 'fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="34 20" stroke-linecap="round"'
  : 'fill="rgba(255,226,236,.55)" stroke="rgba(255,255,255,.95)" stroke-width="6"'}/>
  <path d="M42 45 Q30 85 42 125 Q100 128 108 85 Q100 42 42 45Z" fill="${dashed ? 'none' : 'rgba(255,255,255,.35)'}" stroke="#fff" stroke-width="${dashed ? 7 : 5}" ${dashed ? 'stroke-dasharray="16 12"' : ''}/>
  <path d="M430 40 q-14 45 0 90 M455 48 q-10 37 0 74" stroke="${dashed ? 'transparent' : 'rgba(255,255,255,.6)'}" stroke-width="5" fill="none"/>`;
function finger(tShow = 0, tSolid = 2.4, o = {}) {
  const rot = o.vertical ? "transform:rotate(-90deg);transform-origin:0 0;" : "";
  el(`<div id="fwrap" class="abs" style="left:${FX0}px;top:${FY0}px;width:860px;height:170px;${rot}">
    <svg id="fdash" class="abs" style="left:0;top:0;opacity:1" width="860" height="170" viewBox="0 0 860 170" overflow="visible">${FINGER(true)}</svg>
    <svg id="fsolid" class="abs hide" style="left:0;top:0" width="860" height="170" viewBox="0 0 860 170" overflow="visible">${FINGER(false)}</svg></div>`);
  tl.fromTo("#fdash", { opacity: 1 }, { opacity: 0.35, duration: 0.35, yoyo: true, repeat: 5, ease: "sine.inOut" }, tShow + 0.1);
  const hx = o.hx ?? FX0 + 300, hy = o.hy ?? FY0 + 175;
  el(`<div id="fhint" class="abs bub" style="left:${hx}px;top:${hy}px;width:520px;font-size:58px;opacity:1">Put your finger here 👆</div>`);
  tl.fromTo("#fhint", { y: 0 }, { y: -12, duration: 0.3, yoyo: true, repeat: 5 }, tShow + 0.1);
  tl.to(["#fdash", "#fhint"], { opacity: 0, duration: 0.25 }, tSolid);
  tl.fromTo("#fsolid", { opacity: 0, scaleX: 0.96, transformOrigin: "100% 50%" }, { opacity: 1, scaleX: 1, duration: 0.3, ease: "back.out(2)" }, tSolid);
  sfx(tSolid, "sparkle", 1.2);
}
// speech bubble text near a point
function bubble(t, html, x, y, dur = 2, size = 62) {
  const d = document.createElement("div"); d.className = "abs bub"; d.innerHTML = html;
  Object.assign(d.style, { left: (x - 210) + "px", top: y + "px", fontSize: size + "px", opacity: 0 });
  fxLayer.appendChild(d);
  tl.fromTo(d, { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2.5)", immediateRender: false }, t);
  if (dur) tl.to(d, { opacity: 0, duration: 0.25 }, t + dur);
  return d;
}
// an emoji "actor" on the fx layer, starting at (x,y), hidden until shown
function actor(ch, x, y, size = 100) {
  const d = document.createElement("div"); d.className = "abs"; d.textContent = ch;
  d.style.left = x + "px"; d.style.top = y + "px"; d.style.fontSize = size + "px"; d.style.opacity = 0;
  fxLayer.appendChild(d); return d;
}
function shake(sel, t, d = 1.5, a = 6) {
  tl.fromTo(sel, { x: -a }, { x: a, duration: 0.06, yoyo: true, repeat: Math.round(d / 0.06), ease: "none", immediateRender: false }, t);
  tl.set(sel, { x: 0 }, t + d + 0.07);
}
// soft hook title that is on screen from frame 0
function title(html, dur, size = 92) {
  const id = uid("tt");
  el(`<div id="${id}" class="abs say" style="font-size:${size}px;opacity:1">${html}</div>`);
  if (dur) tl.to("#" + id, { opacity: 0, y: -30, duration: 0.3 }, dur);
  return "#" + id;
}
const BANDAGE = `<rect x="4" y="30" width="92" height="40" rx="20" fill="#f6d2a8" stroke="#2a1f3d" stroke-width="4"/><rect x="34" y="34" width="32" height="32" rx="6" fill="#fde7c8"/><path d="M50 60 C38 52 40 42 46 42 C49 42 50 45 50 46 C50 45 51 42 54 42 C60 42 62 52 50 60Z" fill="#ff5c8a"/><g fill="#d9a877"><circle cx="18" cy="44" r="2.5"/><circle cx="18" cy="56" r="2.5"/><circle cx="82" cy="44" r="2.5"/><circle cx="82" cy="56" r="2.5"/></g>`;
// full-stage overlay (in scene, behind Lumi)
function overlay(id, css, front = false) {
  const d = document.createElement("div"); d.id = id; d.className = "abs";
  Object.assign(d.style, { left: 0, top: 0, width: "1080px", height: "1920px" }); d.style.cssText += css;
  (front ? document.getElementById("front") : scene).appendChild(d); return "#" + id;
}
function flash(t) {
  const f = actor("", 0, 0, 10); Object.assign(f.style, { width: "1080px", height: "1920px", background: "#fff" });
  tl.fromTo(f, { opacity: 0 }, { opacity: 0.8, duration: 0.05, yoyo: true, repeat: 3, immediateRender: false }, t);
}
// many small things falling over a time range
function fall(ch, t0, t1, n, size, x0 = 0, x1 = 1080, y1 = 1900, dur = 1.1) {
  for (let i = 0; i < n; i++) {
    const t = t0 + (t1 - t0) * i / n, x = x0 + rnd() * (x1 - x0);
    const a = actor(ch, x, -80, size * (0.7 + rnd() * 0.5));
    tl.fromTo(a, { opacity: 0.9, y: 0 }, { y: y1, duration: dur, ease: "none", immediateRender: false }, t);
    tl.set(a, { opacity: 0 }, t + dur);
  }
}
