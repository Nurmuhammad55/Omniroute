// Protect Lumi from the storm! Finger = roof. Lightning zaps it, Lumi dries and wraps it.
DUR = 23.5;
gsap.set("#lumi-wrap", { x: -170 }); POS.x = -170;
const dark = overlay("dark", "background:rgba(20,18,50,.55);opacity:0");
title("Protect Lumi<br>from the storm! ⛈️🥺", 3.8, 96);
finger(0, 2.6);
const clouds = [actor("🌩️", 120, 360, 200), actor("☁️", 520, 300, 230), actor("🌧️", 800, 380, 200)];
clouds.forEach((c, i) => { tl.set(c, { opacity: 1 }, 0); tl.fromTo(c, { x: -40 }, { x: 40, duration: 2, yoyo: true, repeat: 5, ease: "sine.inOut", immediateRender: false }, i * 0.3); });
tl.to(dark, { opacity: 1, duration: 1.2 }, 0.2);
walk(0, 230, 1.5); talk(0.2, 2, 8);
sfx(1.5, "bang", 0.6); flash(1.5); surprise(1.6); look(1.6, 0, -30);
cower(2.0, 2.4); bubble(2.1, "help me 🥺", 510, 1040, 1.7, 60);
// rain splashes on the finger
fall("💧", 0.4, 2.5, 18, 60, 0, 1080, 1900, 1.0);
fall("💧", 2.7, 7.8, 55, 60, 300, 1080, FY0 + 60, 0.55);
fall("💧", 2.7, 7.8, 25, 55, 0, 290, 1900, 1.0);
for (let t = 3.0; t < 7.8; t += 0.6) sfx(t, "splash", 0.9 + rnd() * 0.4);
for (let t = 3.2; t < 7.6; t += 1.1) burst(t, 380 + rnd() * 600, FY0 + 10, ["💦"], 3, 70);
look(4.5, 0, -30); mood(4.5, "happy"); surprise(4.7);
dance(5.1, 4); bubble(5.3, "So dry! 😄", 560, 1020, 1.4, 66);
// lightning strike
const st = 8.3, SX = 640;
el(`<svg id="bolt" class="abs hide" style="left:${SX - 90}px;top:${FY0 - 560}px" width="180" height="560" viewBox="0 0 180 560"><path d="M110 0 L30 280 L95 280 L50 560 L170 220 L100 220 L150 0Z" fill="#ffe14d" stroke="#fff" stroke-width="8"/></svg>`);
tl.fromTo("#bolt", { opacity: 0 }, { opacity: 1, duration: 0.04, yoyo: true, repeat: 5, immediateRender: false }, st);
tl.set("#bolt", { opacity: 0 }, st + 0.5);
sfx(st, "bang", 0.8); sfx(st + 0.1, "crack", 0.7); flash(st);
el(`<svg id="burn" class="abs hide" style="left:${SX - 85}px;top:${FY0 + 10}px" width="170" height="100" viewBox="0 0 170 100"><ellipse cx="85" cy="50" rx="78" ry="38" fill="#4a3a48"/><ellipse cx="65" cy="40" rx="18" ry="9" fill="#fff" opacity=".2"/></svg>`);
pop("#burn", st + 0.1, "back.out(3)");
const smoke = actor("💨", SX - 40, FY0 - 120, 90);
tl.fromTo(smoke, { opacity: 0, y: 0 }, { opacity: 0.9, y: -120, duration: 1.2, immediateRender: false }, st + 0.2); tl.to(smoke, { opacity: 0, duration: 0.3 }, st + 1.4);
sfx(st + 0.15, "ouch"); bigText(st + 0.15, "ZAP!", "#ffe14d", 150, FY0 - 300, 1.3);
surprise(st + 0.05); zoom(st, 1.18, SX, FY0 + 200, 0.4); zoom(9.6, 1, SX, FY0 + 200, 0.5);
worry(10.0, 1.7); cry(10.0, 1.8); look(10.0, 20, -30);
bubble(10.1, "Your finger! 😢", 560, 1030, 1.7, 66);
// rain stops
tl.to(dark, { opacity: 0, duration: 1.5 }, 11.5);
clouds.forEach((c, i) => tl.to(c, { x: i === 1 ? 0 : (i ? 500 : -500), opacity: 0, duration: 1.2 }, 11.5));
walk(11.9, 150, 0.6, true);
leap(12.5, 140, -(1486 - (FY0 + 22)));
mood(13.2, "happy"); look(13.2, -25, 10);
// rubs it with a towel
const towel = actor("🧻", SX - 60, FY0 - 90, 110);
tl.fromTo(towel, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, 13.6);
tl.fromTo(towel, { x: -50 }, { x: 50, duration: 0.18, yoyo: true, repeat: 7, immediateRender: false }, 13.7);
tl.to(towel, { opacity: 0, duration: 0.2 }, 15.2);
tl.to([AL, AR], { rotation: 25, svgOrigin: "250 345", duration: 0.18, yoyo: true, repeat: 7 }, 13.7);
for (let i = 0; i < 4; i++) sfx(13.7 + i * 0.36, "whoosh", 1.4);
tl.to("#burn", { scale: 0.5, opacity: 0.4, duration: 1.4 }, 13.8);
// kiss + bandage + blanket
const k = 15.3;
lean(k, -22, 0.6);
const kissE = actor("😘", SX + 250, FY0 - 400, 110);
tl.fromTo(kissE, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(3)", immediateRender: false }, k); tl.to(kissE, { opacity: 0, duration: 0.25 }, k + 1.1);
sfx(k + 0.2, "kiss"); burst(k + 0.3, SX, FY0, ["💖", "✨"], 7, 150);
tl.to("#burn", { scale: 0, duration: 0.4 }, k + 0.4);
const bd = art(BANDAGE, SX - 90, FY0 + 20, 180);
pop(bd, k + 0.9); sfx(k + 0.9, "pop", 1.2);
pat(k + 1.3, 2);
// rainbow
const rb = actor("🌈", -30, 380, 420);
tl.fromTo(rb, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.6)", immediateRender: false }, 17.2);
sfx(17.2, "sparkle"); surprise(17.3); look(17.3, -20, -30);
bubble(17.6, "A rainbow! 🌈", 330, 560, 1.6, 66);
dance(18.4, 3);
const ty = 19.8;
tl.to(rb, { opacity: 0.35, duration: 0.4 }, ty);
say(ty, "Thank you for<br>protecting me! 💖", 1.9, 90);
hug(ty, 1.6); sfx(ty, "sparkle");
burst(ty + 0.4, 780, FY0 - 80, ["💖", "💗"], 8, 200);
endCard(21.8, "Protect Lumi again<br>tomorrow? 👆💖");
