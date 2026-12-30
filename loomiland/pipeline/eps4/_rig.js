// Character rig for Lumi: walk, run, cower, cry, surprise, dance, hug... (overrides finish()).
const BODY = "#lumi-body", SVG = "#lumi";
const AL = "#arm-l", AR = "#arm-r", SH_L = "78 345", SH_R = "422 345";
function resetPose(t, d = 0.2) {
  tl.to(BODY, { rotation: 0, scaleX: 1, scaleY: 1, svgOrigin: "250 540", duration: d }, t);
  tl.to([AL, AR], { x: 0, y: 0, rotation: 0, duration: d }, t);
  tl.to(["#ear-l", "#ear-r"], { rotation: 0, scaleY: 1, duration: d }, t);
  tl.to("#eyes", { scale: 1, scaleY: 1, svgOrigin: "250 320", duration: d }, t);
}
// walk or run by dx pixels over dur seconds
function walk(t, dx, dur, run = false) {
  const step = run ? 0.18 : 0.3, n = Math.max(2, Math.round(dur / step)), dir = Math.sign(dx) || 1;
  tl.to("#lumi-wrap", { x: "+=" + dx, duration: dur, ease: run ? "power1.inOut" : "none" }, t);
  const x0 = POS.x;
  for (let i = 0; i < n; i++) {
    const s = t + i * (dur / n), h = run ? 34 : 20, side = i % 2 ? 1 : -1;
    tl.to(SVG, { y: -h, duration: dur / n / 2, yoyo: true, repeat: 1, ease: "sine.out" }, s);
    tl.to(BODY, { rotation: (run ? 9 * dir : 0) + side * 4, svgOrigin: "250 540", duration: dur / n, ease: "sine.inOut" }, s);
    tl.to(i % 2 ? "#foot-l" : "#foot-r", { y: -22, x: 10 * dir, duration: dur / n / 2, yoyo: true, repeat: 1 }, s);
    tl.to(AL, { rotation: side * (run ? 35 : 20), svgOrigin: SH_L, duration: dur / n }, s);
    tl.to(AR, { rotation: -side * (run ? 35 : 20), svgOrigin: SH_R, duration: dur / n }, s);
    tl.to("#ear-l", { rotation: -side * 9 - (run ? 12 * dir : 0), svgOrigin: "160 210", duration: dur / n }, s + 0.04);
    tl.to("#ear-r", { rotation: -side * 9 - (run ? 12 * dir : 0), svgOrigin: "340 210", duration: dur / n }, s + 0.04);
    sfx(s, "click", run ? 1.3 : 1);
    POS.x = x0 + dx * i / n;
    if (run && i % 2 === 0) puff(s, dir);
  }
  POS.x = x0 + dx;
  resetPose(t + dur);
}
// Lumi's offset from her start spot (left 300, top 1150), tracked as scenes are built in time order
const POS = { x: 0, y: 0 };
function puff(t, dir) {
  const p = actor("💨", 300 + POS.x + (dir > 0 ? -30 : 270), 1150 + POS.y + 270, 64);
  tl.fromTo(p, { opacity: 0, x: 0 }, { opacity: 0.85, duration: 0.05, immediateRender: false }, t)
    .to(p, { opacity: 0, x: -70 * dir, duration: 0.45 }, t + 0.05);
}
function surprise(t) {
  tl.to(SVG, { y: -70, duration: 0.14, yoyo: true, repeat: 1, ease: "power2.out" }, t);
  tl.to(["#ear-l", "#ear-r"], { scaleY: 1.15, svgOrigin: "250 220", duration: 0.12, yoyo: true, repeat: 3 }, t);
  tl.to("#eyes", { scale: 1.2, svgOrigin: "250 320", duration: 0.12, yoyo: true, repeat: 3 }, t);
  tl.to("#mouth-open", { attr: { ry: 20 }, duration: 0.1, yoyo: true, repeat: 1, repeatDelay: 0.4 }, t);
  tl.to([AL, AR], { y: -40, duration: 0.12, yoyo: true, repeat: 1 }, t);
  sfx(t, "boing", 1.4);
}
// crouch with paws over the head, eyes squeezed, trembling
function cower(t, d) {
  tl.to(BODY, { scaleY: 0.86, scaleX: 1.07, svgOrigin: "250 540", duration: 0.18 }, t);
  tl.to(AL, { x: 85, y: -170, rotation: 50, svgOrigin: SH_L, duration: 0.18 }, t);
  tl.to(AR, { x: -85, y: -170, rotation: -50, svgOrigin: SH_R, duration: 0.18 }, t);
  tl.to(["#ear-l"], { rotation: -35, svgOrigin: "160 210", duration: 0.2 }, t);
  tl.to(["#ear-r"], { rotation: 35, svgOrigin: "340 210", duration: 0.2 }, t);
  tl.to("#eyes", { scaleY: 0.25, svgOrigin: "250 320", duration: 0.15 }, t);
  tl.fromTo(SVG, { x: -5 }, { x: 5, duration: 0.05, yoyo: true, repeat: Math.round(d / 0.05), ease: "none", immediateRender: false }, t);
  tl.set(SVG, { x: 0 }, t + d);
  resetPose(t + d);
}
// a quick flinch (for hits nearby)
function flinch(t) {
  tl.to(BODY, { scaleY: 0.9, scaleX: 1.05, svgOrigin: "250 540", duration: 0.07, yoyo: true, repeat: 1 }, t);
  tl.to("#eyes", { scaleY: 0.3, svgOrigin: "250 320", duration: 0.07, yoyo: true, repeat: 1 }, t);
}
function cry(t, d) {
  mood(t, "sad");
  tl.to("#tears", { opacity: 1, duration: 0.1 }, t); tl.to("#tears", { opacity: 0, duration: 0.2 }, t + d);
  for (let s = t; s < t + d - 0.2; s += 0.45) {
    tl.fromTo(["#tear-l", "#tear-r"], { y: 0, opacity: 1 }, { y: 80, opacity: 0, duration: 0.45, ease: "power1.in", immediateRender: false }, s);
  }
  tl.fromTo("#mouth-sad", { y: 0 }, { y: 3, duration: 0.08, yoyo: true, repeat: Math.round(d / 0.08), immediateRender: false }, t);
  tl.to(["#ear-l"], { rotation: -25, svgOrigin: "160 210", duration: 0.3 }, t);
  tl.to(["#ear-r"], { rotation: 25, svgOrigin: "340 210", duration: 0.3 }, t);
  tl.to(BODY, { rotation: -4, svgOrigin: "250 540", duration: 0.3 }, t);
  tl.to(["#ear-l", "#ear-r", BODY], { rotation: 0, duration: 0.3 }, t + d);
}
// paws on cheeks (worried)
function worry(t, d) {
  tl.to(AL, { x: 70, y: -20, rotation: -25, svgOrigin: SH_L, duration: 0.2 }, t);
  tl.to(AR, { x: -70, y: -20, rotation: 25, svgOrigin: SH_R, duration: 0.2 }, t);
  tl.to([AL, AR], { x: 0, y: 0, rotation: 0, duration: 0.2 }, t + d);
}
// jump with anticipation to a new place (dx, dy relative), with squash and stretch
function leap(t, dx, dy, d = 0.6) {
  tl.to(BODY, { scaleY: 0.78, scaleX: 1.12, svgOrigin: "250 540", duration: 0.14 }, t);
  tl.to([AL, AR], { y: 20, duration: 0.14 }, t);
  tl.to(BODY, { scaleY: 1.18, scaleX: 0.9, duration: 0.16 }, t + 0.14);
  tl.to(AL, { rotation: 150, svgOrigin: SH_L, duration: 0.16 }, t + 0.14);
  tl.to(AR, { rotation: -150, svgOrigin: SH_R, duration: 0.16 }, t + 0.14);
  tl.to("#lumi-wrap", { x: "+=" + dx, duration: d, ease: "none" }, t + 0.14);
  tl.to("#lumi-wrap", { y: "+=" + (dy - 160), duration: d * 0.55, ease: "power2.out" }, t + 0.14);
  tl.to("#lumi-wrap", { y: "+=" + 160, duration: d * 0.45, ease: "power2.in" }, t + 0.14 + d * 0.55);
  tl.to(["#ear-l", "#ear-r"], { rotation: 0, scaleY: 0.85, svgOrigin: "250 220", duration: d / 2, yoyo: true, repeat: 1 }, t + 0.14);
  POS.x += dx; POS.y += dy;
  sfx(t + 0.14, "whoosh", 1.2);
  const land = t + 0.14 + d;
  tl.to(BODY, { scaleY: 0.8, scaleX: 1.14, duration: 0.08 }, land);
  tl.to(BODY, { scaleY: 1, scaleX: 1, duration: 0.35, ease: "elastic.out(1,0.4)" }, land + 0.08);
  tl.to([AL, AR], { rotation: 0, y: 0, duration: 0.2 }, land);
  sfx(land, "boing", 1);
}
// little happy dance: hops with alternating tilt and raised paws
function dance(t, n = 4) {
  for (let i = 0; i < n; i++) {
    const s = t + i * 0.36, side = i % 2 ? 1 : -1;
    tl.to(SVG, { y: -45, duration: 0.18, yoyo: true, repeat: 1, ease: "sine.out" }, s);
    tl.to(BODY, { rotation: side * 10, svgOrigin: "250 540", duration: 0.18 }, s);
    tl.to(AL, { rotation: 140 + side * 15, svgOrigin: SH_L, duration: 0.18 }, s);
    tl.to(AR, { rotation: -140 + side * 15, svgOrigin: SH_R, duration: 0.18 }, s);
    tl.to(["#ear-l", "#ear-r"], { rotation: -side * 14, duration: 0.18 }, s + 0.05);
    sfx(s, "pop", 1.1 + side * 0.1);
  }
  resetPose(t + n * 0.36);
}
function lean(t, deg, d, origin = "250 540") {
  tl.to(BODY, { rotation: deg, svgOrigin: origin, duration: 0.25 }, t);
  tl.to(BODY, { rotation: 0, duration: 0.25 }, t + d);
}
function pat(t, n = 2) {
  for (let i = 0; i < n; i++) tl.to(AR, { y: 40, rotation: 20, svgOrigin: SH_R, duration: 0.12, yoyo: true, repeat: 1 }, t + i * 0.3);
  sfx(t, "click"); sfx(t + 0.3, "click");
}
function hug(t, d) {
  tl.to(BODY, { scaleY: 0.92, scaleX: 1.05, svgOrigin: "250 540", duration: 0.25 }, t);
  tl.to(AL, { x: 60, y: 60, rotation: -60, svgOrigin: SH_L, duration: 0.25 }, t);
  tl.to(AR, { x: -60, y: 60, rotation: 60, svgOrigin: SH_R, duration: 0.25 }, t);
  tl.to("#eyes", { scaleY: 0.25, svgOrigin: "250 320", duration: 0.2 }, t);
  tl.fromTo(BODY, { rotation: -4 }, { rotation: 4, duration: 0.4, yoyo: true, repeat: Math.round(d / 0.4) - 1, ease: "sine.inOut", immediateRender: false }, t + 0.25);
  resetPose(t + d);
}
// camera zoom on a point of the stage
function zoom(t, s, x, y, d = 0.5) { tl.to("#stage", { scale: s, transformOrigin: `${x}px ${y}px`, duration: d, ease: "power2.inOut" }, t); }
finish = function () {
  const D = DUR;
  document.getElementById("stage").dataset.duration = D;
  for (let t = 0.6; t < D; t += 1.3) tl.fromTo(BODY, { y: 0 }, { y: -8, duration: 0.65, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t);
  for (let t = 1.9; t < D; t += 2.9) if (!(window.NOBLINK && t > NOBLINK[0] - 0.3 && t < NOBLINK[1])) tl.fromTo("#eyes", { scaleY: 1 }, { scaleY: 0.1, svgOrigin: "250 320", duration: 0.07, yoyo: true, repeat: 1, immediateRender: false }, t);
  document.querySelectorAll(".star").forEach((s, i) => { if (i % 4 === 0) tl.fromTo(s, { opacity: 0.9 }, { opacity: 0.2, duration: 0.8, yoyo: true, repeat: Math.floor(D / 0.8) - 1, ease: "sine.inOut" }, (i % 7) * 0.2); });
  tl.to({}, { duration: D }, 0);
  window.__timelines.main = tl;
};
