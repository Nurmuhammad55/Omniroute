// Protect Lumi from the bees! (acted version)
DUR = 23.5;
const SX = 650;
gsap.set("#lumi-wrap", { x: -170 }); POS.x = -170;
title("Protect Lumi<br>from the bees! 🐝🥺", 3.8, 96);
finger(0, 2.6);
// Lumi strolls in, humming
walk(0.0, 230, 1.5); talk(0.3, 2, 8);
// two bees circling up high
const hov = [actor("🐝", 620, 300, 90), actor("🐝", 860, 380, 80)];
hov.forEach((b, i) => {
  tl.set(b, { opacity: 1 }, 0);
  tl.fromTo(b, { x: 0, y: 0 }, { x: i ? -90 : 90, y: i ? 40 : -30, duration: 0.5, yoyo: true, repeat: 4, ease: "sine.inOut", immediateRender: false }, 0);
  tl.to(b, { y: -500, opacity: 0, duration: 0.5 }, 2.9);
});
sfx(0.2, "buzz", 1); sfx(1.3, "buzz", 1.1);
look(1.4, 18, -30); surprise(1.6);
cower(2.0, 2.4); bubble(2.1, "help me 🥺", 450 + POS.x * 0 + 60, 1040, 1.7, 60);
// bees bounce off the finger
const hits = [[520, 3.1], [760, 3.6], [430, 4.1], [900, 4.5], [610, 5.0], [820, 5.5], [500, 6.0], [700, 6.5], [940, 7.0], [560, 7.5]];
hits.forEach(([x, t], i) => {
  const b = actor("🐝", x - 50 + (i % 3 - 1) * 120, -140, 96);
  tl.set(b, { opacity: 1 }, t - 0.6);
  tl.fromTo(b, { x: 0, y: 0, rotation: -20 }, { x: -(i % 3 - 1) * 120, y: FY0 + 80, rotation: 15, duration: 0.6, ease: "power1.in", immediateRender: false }, t - 0.6);
  tl.to(b, { x: (i % 2 ? 1 : -1) * (260 + i * 15), y: -260, rotation: i % 2 ? 200 : -200, duration: 0.8, ease: "power2.out" }, t);
  tl.set(b, { opacity: 0 }, t + 0.8);
  sfx(t, "bonk", 0.85 + (i % 4) * 0.08); if (i % 2 === 0) sfx(t - 0.5, "buzz", 1 + (i % 3) * 0.1);
  burst(t, x, FY0 + 20, ["💫", "✨"], 4, 90);
  tl.fromTo("#fsolid", { y: 0 }, { y: 6, duration: 0.06, yoyo: true, repeat: 1, immediateRender: false }, t);
  if (i < 3) flinch(t);
});
// she peeks, realises she is safe, and dances
look(4.5, 0, -30); mood(4.5, "happy"); surprise(4.7);
dance(5.1, 4); bubble(5.3, "Yay! 🎉", 560, 1020, 1.4, 70);
look(6.7, 15, -30); wave(6.8, 2); talk(6.8, 2);
// the sting
const st = 8.3;
const stinger = actor("🐝", SX - 50, -140, 110);
tl.set(stinger, { opacity: 1 }, st - 0.7);
tl.fromTo(stinger, { y: 0, rotation: -10 }, { y: FY0 + 70, rotation: 30, duration: 0.7, ease: "power2.in", immediateRender: false }, st - 0.7);
sfx(st - 0.7, "buzz", 0.9);
el(`<svg id="bump" class="abs hide" style="left:${SX - 80}px;top:${FY0 - 40}px" width="160" height="120" viewBox="0 0 160 120"><ellipse cx="80" cy="70" rx="70" ry="45" fill="#ff6b7a" stroke="#fff" stroke-width="5"/><ellipse cx="60" cy="56" rx="16" ry="10" fill="#fff" opacity=".45"/></svg>`);
tl.fromTo("#bump", { scale: 0, opacity: 1, transformOrigin: "50% 90%" }, { scale: 1, duration: 0.5, ease: "back.out(3)" }, st + 0.05);
tl.fromTo("#bump", { scale: 1 }, { scale: 1.12, duration: 0.25, yoyo: true, repeat: 7, ease: "sine.inOut", immediateRender: false }, st + 0.6);
sfx(st, "ouch"); bigText(st + 0.1, "OUCH!", "#ff6b7a", 150, FY0 - 260, 1.3);
tl.to(stinger, { x: 300, y: -200, rotation: 90, duration: 0.9, ease: "power2.in" }, st + 0.5);
surprise(st + 0.05); zoom(st, 1.18, SX, FY0 + 200, 0.4); zoom(9.6, 1, SX, FY0 + 200, 0.5);
// Lumi is upset for the finger
worry(10.0, 1.7); cry(10.0, 1.8); look(10.0, 20, -30);
bubble(10.1, "Your finger! 😢", 560, 1030, 1.7, 66);
// she runs over and leaps up onto the finger
walk(11.9, 150, 0.6, true);
leap(12.5, 140, -(1486 - (FY0 + 22)));
mood(13.2, "happy"); look(13.2, -25, 10);
// blow, then a kiss
lean(13.5, -14, 1.3);
const blow = actor("💨", SX - 10, FY0 - 150, 90);
tl.fromTo(blow, { opacity: 0, x: 40 }, { opacity: 1, x: -40, duration: 0.35, yoyo: true, repeat: 3, immediateRender: false }, 13.6);
sfx(13.6, "whoosh", 0.7); sfx(14.3, "whoosh", 0.7); talk(13.6, 2, 10);
const k = 15.0;
lean(k, -22, 0.6);
const kissE = actor("😘", SX + 250, FY0 - 400, 110);
tl.fromTo(kissE, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(3)", immediateRender: false }, k); tl.to(kissE, { opacity: 0, duration: 0.25 }, k + 1.1);
sfx(k + 0.2, "kiss"); sfx(k + 0.45, "kiss", 1.2);
burst(k + 0.3, SX, FY0, ["💖", "💗", "✨"], 8, 160);
tl.to("#bump", { scale: 0, duration: 0.5, ease: "power2.in" }, k + 0.5);
const bd = art(BANDAGE, SX - 90, FY0 + 20, 180);
pop(bd, k + 1.0); sfx(k + 1.0, "pop", 1.2); sfx(k + 1.1, "sparkle");
look(k + 1.0, -20, 15); pat(k + 1.4, 2); look(k + 2.1, 0, 0);
// bees come back to say sorry with honey
const s = 17.0;
const b1 = actor("🐝", 1100, 520, 100), b2 = actor("🍯", 1160, 600, 90);
[b1, b2].forEach((b, i) => {
  tl.set(b, { opacity: 1 }, s);
  tl.fromTo(b, { x: 0 }, { x: -300 - i * 40, duration: 0.8, ease: "power2.out", immediateRender: false }, s + i * 0.1);
  tl.fromTo(b, { y: 0 }, { y: -18, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, s + 0.8);
});
sfx(s, "buzz", 1.3); look(s, 25, -10); surprise(s + 0.3);
bubble(s + 0.6, "Sorry! 🐝🍯", 760, 380, 1.6, 66);
wave(s + 0.9, 2); talk(s + 0.9, 2);
tl.to(b2, { x: -240, y: 160, duration: 0.5, ease: "power2.inOut" }, s + 2.0); sfx(s + 2.5, "pop", 1.3);
tl.to(b1, { x: 300, y: -300, opacity: 0, duration: 0.8 }, s + 2.0);
dance(s + 2.6, 2);
tl.to(b2, { opacity: 0, duration: 0.3 }, 19.6);
// thank you hug
const ty = 19.8;
say(ty, "Thank you for<br>protecting me! 💖", 1.9, 90);
hug(ty, 1.6); sfx(ty, "sparkle");
burst(ty + 0.4, 780, FY0 - 80, ["💖", "💗"], 8, 200);
sparkleRain(ty + 0.3, 1.3);
endCard(21.8, "Protect Lumi again<br>tomorrow? 👆💖");
