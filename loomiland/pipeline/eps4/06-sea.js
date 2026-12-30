// Lumi is lost at sea! Finger = boat. A shark nibbles it; they reach an island.
DUR = 23.5;
FX0 = 300; FY0 = 1300;
gsap.set("#lumi-wrap", { x: -180, y: 90 }); POS.x = -180; POS.y = 90;
el(`<svg class="abs" style="left:0;top:1080px" width="1080" height="840" viewBox="0 0 1080 840"><rect y="20" width="1080" height="820" fill="#2f74b5"/><rect y="20" width="1080" height="60" fill="#4f95d1"/></svg>`);
const fr = document.getElementById("front");
fr.innerHTML = `<svg id="wave" class="abs" style="left:-120px;top:1420px" width="1320" height="500" viewBox="0 0 1320 500"><path d="M0 30 Q55 0 110 30 T220 30 T330 30 T440 30 T550 30 T660 30 T770 30 T880 30 T990 30 T1100 30 T1210 30 T1320 30 V500 H0Z" fill="#3c86c7" opacity=".92"/><path d="M0 30 Q55 0 110 30 T220 30 T330 30 T440 30 T550 30 T660 30 T770 30 T880 30 T990 30 T1100 30 T1210 30 T1320 30" stroke="#bfe3ff" stroke-width="8" fill="none"/></svg>`;
tl.fromTo("#wave", { x: 0 }, { x: -110, duration: 1.6, repeat: 14, ease: "none", immediateRender: false }, 0);
tl.fromTo("#lumi-wrap", { rotation: -5 }, { rotation: 5, duration: 0.8, yoyo: true, repeat: 7, ease: "sine.inOut", immediateRender: false }, 0);
const ring = actor("🛟", 240, 1330, 280);
tl.set(ring, { opacity: 1 }, 0); tl.to(ring, { opacity: 0, y: 200, duration: 0.6 }, 4.3);
title("Lumi is lost<br>at sea! 🌊🥺", 3.8, 100);
finger(0, 2.6, { hy: 1520 });
tl.fromTo("#fwrap", { y: 0 }, { y: 12, duration: 0.8, yoyo: true, repeat: 26, ease: "sine.inOut", immediateRender: false }, 2.6);
cry(0.3, 2.0); worry(0.3, 2.0);
bubble(0.6, "help me 🥺", 340, 1040, 1.8, 60); sfx(0.6, "splash", 0.8); sfx(1.8, "splash", 0.7);
const fin = actor("🦈", 1100, 1330, 150);
tl.set(fin, { opacity: 1 }, 1.2);
tl.to(fin, { x: -300, duration: 2.6, ease: "sine.inOut" }, 1.2);
surprise(2.4); look(2.4, 30, 10); sfx(2.4, "boing", 0.6);
// climbs aboard
mood(3.4, "happy"); look(3.4, 25, -10);
leap(3.6, 190, (FY0 + 22) - (1486 + 90), 0.6);
tl.set("#lumi-wrap", { rotation: 0 }, 3.6);
bubble(4.6, "A boat! 😃", 560, 1000, 1.3, 66);
dance(5.0, 3);
// sailing: the island and fish go by
const fish = actor("🐠", 1000, 1520, 110);
tl.set(fish, { opacity: 1 }, 5.0);
tl.fromTo(fish, { x: 0, y: 0 }, { keyframes: [{ x: -300, y: -260, duration: 0.6 }, { x: -600, y: 0, duration: 0.6 }], immediateRender: false }, 5.6);
sfx(5.6, "splash", 1.3); sfx(6.8, "splash", 1.2);
// the shark nibbles the boat
const st = 8.3, SX = 760;
tl.to(fin, { x: -350, y: 0, duration: 0.6, ease: "power2.in" }, st - 0.6);
tl.to(fin, { y: -80, rotation: -20, duration: 0.15, yoyo: true, repeat: 1 }, st);
sfx(st, "crack", 0.9); sfx(st + 0.05, "ouch");
el(`<svg id="bite" class="abs hide" style="left:${SX - 90}px;top:${FY0 + 30}px" width="180" height="70" viewBox="0 0 180 70"><path d="M10 60 L30 20 L50 60 L70 20 L90 60 L110 20 L130 60 L150 20 L170 60" stroke="#ff6b7a" stroke-width="10" fill="none" stroke-linejoin="round"/></svg>`);
tl.fromTo("#bite", { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, st + 0.1);
bigText(st + 0.1, "CHOMP!", "#ff6b7a", 140, FY0 - 400, 1.3);
surprise(st + 0.05); zoom(st, 1.15, SX, FY0 + 100, 0.4); zoom(9.6, 1, SX, FY0 + 100, 0.5);
worry(10.0, 1.7); cry(10.0, 1.8); look(10.0, 25, 25);
bubble(10.1, "Your finger! 😢", 560, 1000, 1.7, 64);
// Lumi tells the shark off, gives it a fish-cookie
const k = 12.0;
mood(k, "happy"); lean(k, 15, 1.2); talk(k, 3); tl.to(AR, { rotation: -60, svgOrigin: SH_R, duration: 0.2, yoyo: true, repeat: 3 }, k);
bubble(k, "Be nice! 🍪", 560, 1000, 1.4, 66);
const cookie = actor("🍪", 720, 1180, 90);
tl.fromTo(cookie, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, k + 1.2);
tl.to(cookie, { x: 160, y: 160, rotation: 300, duration: 0.5 }, k + 1.4); tl.set(cookie, { opacity: 0 }, k + 1.9); sfx(k + 1.4, "whoosh");
for (let i = 0; i < 3; i++) { sfx(k + 2 + i * 0.25, "click", 0.8); }
burst(k + 2.3, 860, 1350, ["💙", "💖"], 7, 140); sfx(k + 2.3, "sparkle");
bubble(k + 2.4, "Sorry! 🦈💙", 880, 1100, 1.4, 62);
tl.to("#bite", { opacity: 0, duration: 0.4 }, k + 2.6);
const bd = art(BANDAGE, SX - 90, FY0 + 5, 180); pop(bd, k + 3.0); sfx(k + 3.0, "pop", 1.2);
tl.to(fin, { x: 300, opacity: 0, duration: 1.0 }, k + 3.3);
// island arrives
const isl = el(`<div class="abs" style="left:-500px;top:1000px;font-size:420px;line-height:1">🏝️</div>`);
tl.to(isl, { x: 420, duration: 1.6, ease: "power2.out" }, 16.0);
surprise(16.8); look(16.8, -30, 0);
bubble(17.0, "Land! 🏝️", 560, 1000, 1.3, 66);
leap(18.0, -280, 60, 0.6);
dance(18.9, 2);
const ty = 19.8;
say(ty, "Thank you for<br>saving me! 💖", 1.9, 90);
wave(ty, 4); talk(ty, 3); sfx(ty, "sparkle"); sparkleRain(ty + 0.2, 1.4);
burst(ty + 0.4, 700, FY0, ["💖", "💗"], 8, 200);
endCard(21.8, "Save Lumi again<br>tomorrow? 👆💖");
gsap.set("#sub", { top: 760 }); gsap.set("#tap", { top: 840 });
