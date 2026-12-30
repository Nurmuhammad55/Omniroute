// The hungry dino is coming! Finger = a wall coming down between Lumi and the dino.
DUR = 23.5;
FX0 = 560; FY0 = 1500;
gsap.set("#lumi-wrap", { x: -200 }); POS.x = -200;
title("The hungry dino<br>is coming! 🦖😱", 3.8, 96);
finger(0, 2.6, { vertical: true, hx: 520, hy: 520 });
const dino = actor("🦖", 1100, 1050, 330);
tl.set(dino, { opacity: 1 }, 0);
for (let i = 0; i < 5; i++) {
  tl.to(dino, { x: -70 * (i + 1), duration: 0.35, ease: "power2.out" }, 0.3 + i * 0.5);
  tl.to(dino, { y: -25, duration: 0.17, yoyo: true, repeat: 1 }, 0.3 + i * 0.5);
  sfx(0.3 + i * 0.5, "bang", 0.35); tl.fromTo("#lumi-wrap", { y: 0 }, { y: -10, duration: 0.06, yoyo: true, repeat: 1, immediateRender: false }, 0.33 + i * 0.5);
}
talk(0.1, 2, 8); look(0.3, 25, 0); surprise(1.0);
cower(1.5, 2.6); bubble(1.6, "help me 🥺", 300, 1030, 1.7, 60);
const roar = (t) => { sfx(t, "moo", 0.45); tl.to(dino, { scale: 1.12, rotation: -8, duration: 0.15, yoyo: true, repeat: 3 }, t); burst(t, 860, 1100, ["💢"], 3, 110); };
roar(3.0); bigText(3.0, "ROAR!", "#7ed957", 150, 760, 1.0);
for (let i = 0; i < 3; i++) {
  const t = 4.2 + i * 1.0;
  tl.to(dino, { x: "-=50", duration: 0.2, ease: "power2.in" }, t);
  tl.to(dino, { x: "+=90", rotation: 12, duration: 0.35, ease: "power2.out" }, t + 0.2);
  tl.to(dino, { rotation: 0, duration: 0.2 }, t + 0.55);
  sfx(t + 0.2, "bonk", 0.7); burst(t + 0.2, 740, 1150 + i * 60, ["💫"], 4, 90);
  tl.fromTo("#fwrap", { x: 0 }, { x: -8, duration: 0.06, yoyo: true, repeat: 1, immediateRender: false }, t + 0.2);
}
look(4.5, 25, -10); mood(4.5, "happy"); surprise(4.6);
dance(5.1, 3); bubble(5.3, "Yay! 🎉", 280, 1020, 1.2, 66);
// the bite
const st = 7.8;
tl.to(dino, { x: "-=100", rotation: -15, duration: 0.25, ease: "power2.in" }, st - 0.25);
sfx(st, "crack", 0.9); sfx(st + 0.05, "ouch");
el(`<svg id="bite" class="abs hide" style="left:600px;top:1075px;transform:rotate(90deg)" width="180" height="70" viewBox="0 0 180 70"><path d="M10 10 L30 50 L50 10 L70 50 L90 10 L110 50 L130 10 L150 50 L170 10" stroke="#ff6b7a" stroke-width="10" fill="none" stroke-linejoin="round"/></svg>`);
tl.fromTo("#bite", { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, st + 0.1);
bigText(st + 0.1, "CHOMP!", "#ff6b7a", 140, 760, 1.3);
tl.to(dino, { x: "+=100", rotation: 0, duration: 0.4 }, st + 0.4);
surprise(st + 0.05); zoom(st, 1.15, 650, 1110, 0.4); zoom(9.4, 1, 650, 1110, 0.5);
worry(9.6, 1.6); cry(9.6, 1.7); look(9.6, 25, -10);
bubble(9.7, "Your finger! 😢", 300, 1030, 1.6, 66);
const idea = actor("💡", 330, 1000, 110);
tl.fromTo(idea, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(3)", immediateRender: false }, 11.4);
tl.to(idea, { opacity: 0, duration: 0.2 }, 12.2); sfx(11.4, "ding");
mood(11.4, "happy"); look(11.4, 0, -20); surprise(11.4);
const apple = actor("🍎", 420, 1290, 110);
tl.fromTo(apple, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(3)", immediateRender: false }, 12.3); sfx(12.3, "pop");
tl.to(AR, { rotation: -110, svgOrigin: SH_R, duration: 0.25 }, 12.3);
tl.to(apple, { y: -220, duration: 0.3, ease: "power2.out" }, 12.3);
bubble(12.5, "Are you hungry? 🍎", 300, 960, 1.7, 60);
// throw over the wall
tl.to(apple, { x: 200, y: -800, rotation: 200, duration: 0.45, ease: "power2.out" }, 14.2); sfx(14.2, "whoosh");
tl.to(apple, { x: 440, y: -260, rotation: 400, duration: 0.4, ease: "power2.in" }, 14.65);
tl.to(AR, { rotation: 0, duration: 0.2 }, 14.3);
look(14.3, 20, -30); look(14.7, 30, 0);
tl.to(dino, { y: -60, duration: 0.2, yoyo: true, repeat: 1 }, 14.8);
tl.to(apple, { opacity: 0, duration: 0.05 }, 15.05);
for (let i = 0; i < 4; i++) { sfx(15.1 + i * 0.25, "click", 0.8); tl.to(dino, { scaleY: 0.94, duration: 0.12, yoyo: true, repeat: 1 }, 15.1 + i * 0.25); }
bubble(15.2, "Yum! 😋", 880, 860, 1.5, 70);
burst(16.2, 900, 1150, ["💚", "💖"], 8, 160); sfx(16.2, "sparkle");
tl.to(dino, { x: "-=40", rotation: -12, duration: 0.3, yoyo: true, repeat: 1 }, 16.8);
bubble(16.9, "Sorry! 🦖💚", 880, 850, 1.5, 62);
tl.to("#bite", { opacity: 0, duration: 0.4 }, 17.3);
const bd = art(BANDAGE, 555, 1020, 180); gsap.set(bd, { rotation: 90 });
pop(bd, 17.6); sfx(17.6, "pop", 1.2);
// Lumi runs to the finger and hugs it, the dino waves its tail
walk(18.2, 150, 0.7, true);
tl.to(dino, { rotation: 8, duration: 0.3, yoyo: true, repeat: 5 }, 19.0);
const ty = 19.8;
say(ty, "Thank you for<br>protecting me! 💖", 1.9, 90);
hug(ty, 1.6); sfx(ty, "sparkle");
burst(ty + 0.4, 560, 1150, ["💖", "💗"], 8, 200);
endCard(21.8, "Protect Lumi again<br>tomorrow? 👆💖");
gsap.set("#sub", { top: 1640 }); gsap.set("#tap", { top: 1720 });
