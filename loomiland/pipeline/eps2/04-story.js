// Lumi lost her carrot! A tiny search story.
DUR = 18;
enter(0);
say(0.9, "Oh no! Where is my carrot? 😢", 2.2, 88);
mood(1.0, "sad");
const spots = [[A.BUSH, 60], [A.POT, 390], [A.GIFT, 720]];
const sp = spots.map(([svg, x]) => art(svg, x, 640, 300));
sp.forEach((s, i) => pop(s, 3.0 + i * 0.2));
const found = [[A.BUTTERFLY, "Not here! 🦋"], [A.FROG, "Not here! 🐸"], [A.CARROT, "Found it! 🥕"]];
found.forEach(([svg, txt], i) => {
  const t = 4.0 + i * 3.0, x = spots[i][1];
  look(t, (i - 1) * 22, -14); mood(t, "think");
  tl.fromTo(sp[i], { rotation: -6, transformOrigin: "50% 100%" }, { rotation: 6, duration: 0.12, yoyo: true, repeat: 5 }, t + 0.3);
  sfx(t + 0.3, "click"); sfx(t + 0.55, "click");
  const c = art(svg, x + 60, 640, 180);
  tl.fromTo(c, { y: 60, opacity: 0, scale: 0.4 }, { y: -170, opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, t + 1.0);
  sfx(t + 1.0, i === 2 ? "ding" : "pop", 1.2);
  say(t + 1.1, txt, 1.6, 104);
  if (i < 2) { tl.to(c, { x: i ? -200 : 300, y: -400, opacity: 0, duration: 0.8, ease: "power1.in" }, t + 2.2); mood(t + 1.2, "sad"); }
  else {
    mood(t + 1.1, "happy"); jump(t + 1.2, 170, 2); burst(t + 1.2, x + 150, 560, ["⭐", "✨"], 8, 220);
    tl.to(c, { x: 450 - (x + 60), y: 690, scale: 0.5, duration: 0.6, ease: "power2.in" }, t + 2.7);
    tl.to(c, { opacity: 0, duration: 0.1 }, t + 3.3); talk(t + 3.2, 3, 24); sfx(t + 3.3, "pop", 0.6); sfx(t + 3.55, "pop", 0.6);
  }
});
sp.forEach(s => hide(s, 13.6));
say(13.8, "Yummy! 😋💖", 1.4, 110); sparkleRain(13.8, 1.2);
endCard(15.6, "More Lumi stories<br>tomorrow! 💖");
