// Don't let Lumi fall! Finger = bridge over a gap. Lumi tiptoes across; it tickles.
DUR = 23.5;
FX0 = 300; FY0 = 1478;
gsap.set("#lumi-wrap", { x: -260 }); POS.x = -260;
// the ravine
el(`<svg class="abs" style="left:0;top:1105px" width="1080" height="815" viewBox="0 0 1080 815"><path d="M380 0 Q360 300 420 815 L680 815 Q740 300 720 0Z" fill="#1c2244"/><path d="M380 0 Q360 300 420 815" stroke="#2a1f3d" stroke-width="10" fill="none"/><path d="M720 0 Q740 300 680 815" stroke="#2a1f3d" stroke-width="10" fill="none"/><path d="M400 60 q20 20 0 40 M700 120 q-20 20 0 40" stroke="#3a4577" stroke-width="8" fill="none"/></svg>`);
// broken old bridge planks
const planks = [0, 1, 2, 3].map(i => art(`<rect x="5" y="30" width="90" height="40" rx="8" fill="#b07a4a" stroke="#2a1f3d" stroke-width="5"/>`, 385 + i * 82, 1410, 90));
planks.forEach((p, i) => gsap.set(p, { opacity: 1 }));
title("Don't let<br>Lumi fall! 🌉😱", 3.8, 100);
walk(0, 140, 1.0);
look(0.6, 30, 15); talk(0.3, 2, 8);
// planks crack and fall
sfx(1.2, "crack", 1);
planks.forEach((p, i) => {
  tl.to(p, { rotation: i % 2 ? 25 : -25, duration: 0.15, yoyo: true, repeat: 1 }, 1.2 + i * 0.08);
  tl.to(p, { y: 600, rotation: i % 2 ? 140 : -160, opacity: 0, duration: 0.9, ease: "power2.in" }, 1.5 + i * 0.12);
});
sfx(1.6, "whoosh", 0.6);
surprise(1.3); look(1.4, 30, 25);
worry(1.9, 2.2); bubble(1.9, "help me 🥺", 260, 1040, 1.8, 60);
tl.fromTo(SVG, { x: -4 }, { x: 4, duration: 0.05, yoyo: true, repeat: 30, ease: "none", immediateRender: false }, 2.0);
finger(0, 2.8, { hx: 520, hy: 1660 });
// Lumi tests the bridge with one foot
tl.to("#foot-r", { x: 40, y: -30, duration: 0.3, yoyo: true, repeat: 3 }, 3.4); sfx(3.6, "click"); sfx(4.2, "click");
look(3.4, 25, 25);
mood(4.6, "happy"); surprise(4.6); bubble(4.8, "A bridge! 😃", 260, 1030, 1.4, 66);
// tiptoe across, finger wobbles
walk(5.6, 260, 2.4);
tl.fromTo("#fwrap", { y: 0 }, { y: 10, duration: 0.3, yoyo: true, repeat: 7, ease: "sine.inOut", immediateRender: false }, 5.6);
// wobble! nearly falls
const w = 8.1;
tl.to("#fwrap", { rotation: 4, transformOrigin: "100% 50%", duration: 0.15, yoyo: true, repeat: 5 }, w);
lean(w, 25, 0.9); surprise(w); sfx(w, "boing", 0.7);
tl.to(AL, { rotation: 120, svgOrigin: SH_L, duration: 0.15, yoyo: true, repeat: 5 }, w);
tl.to(AR, { rotation: -120, svgOrigin: SH_R, duration: 0.15, yoyo: true, repeat: 5 }, w);
bigText(w + 0.1, "WHOA!", "#ffd166", 140, 760, 1.0);
zoom(w, 1.15, 560, 1450, 0.35); zoom(9.3, 1, 560, 1450, 0.5);
// steady
mood(9.4, "happy"); look(9.4, 0, 0);
bubble(9.5, "Phew! 😅", 560, 1040, 1.3, 66);
// the finger tickles: it giggles and shakes, Lumi giggles too
const tk = 10.9;
tl.fromTo("#fwrap", { x: -5 }, { x: 5, duration: 0.07, yoyo: true, repeat: 15, ease: "none", immediateRender: false }, tk);
bubble(tk, "Hee hee! 🤭", 860, 1280, 1.4, 60);
for (let i = 0; i < 4; i++) sfx(tk + i * 0.25, "pop", 1.5 + i * 0.1);
tl.fromTo(BODY, { rotation: -6 }, { rotation: 6, svgOrigin: "250 540", duration: 0.12, yoyo: true, repeat: 7, immediateRender: false }, tk);
talk(tk, 3, 14);
bubble(12.5, "That tickles? 😆", 560, 1020, 1.5, 62);
// hop hop to the other side
leap(14.0, 160, 0, 0.5);
leap(14.9, 180, 0, 0.5);
// on the far side: happy dance, then kiss the finger
mood(15.8, "happy"); dance(15.9, 4);
const k = 17.6;
lean(k + 0.3, -18, 0.6);
const kissE = actor("😘", 720, 1040, 110);
tl.fromTo(kissE, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(3)", immediateRender: false }, k + 0.3); tl.to(kissE, { opacity: 0, duration: 0.25 }, k + 1.3);
sfx(k + 0.4, "kiss"); burst(k + 0.5, 760, 1450, ["💖", "✨"], 7, 150);
const ty = 19.8;
say(ty, "Thank you for<br>saving me! 💖", 1.9, 90);
hug(ty, 1.6); sfx(ty, "sparkle"); sparkleRain(ty + 0.2, 1.4);
endCard(21.8, "Save Lumi again<br>tomorrow? 👆💖");
gsap.set("#sub", { top: 700 }); gsap.set("#tap", { top: 780 });
