// Shape hunt: find the circle, triangle, square.
DUR = 18;
enter(0);
say(0.5, "Shape hunt! 🔍", 1.8);
const objs = [[A.BALL, 60, "CIRCLE ⚪"], [A.PIZZA, 390, "TRIANGLE 🔺"], [A.GIFT, 720, "SQUARE 🟦"]];
const ids = objs.map(([svg, x]) => art(svg, x, 640, 300));
ids.forEach((s, i) => pop(s, 2.3 + i * 0.2));
[2.3, 2.5, 2.7].forEach((t, i) => sfx(t, "pop", 1 + i * 0.15));
const order = [0, 1, 2];
order.forEach((k, r) => {
  const t = 3.4 + r * 3.8;
  say(t, `Find the <em style="color:#7048e8">${objs[k][2].split(" ")[0]}</em>!`, 1.4, 96);
  mood(t + 0.2, "think"); talk(t + 0.2, 1);
  ids.forEach((s, i) => { if (i !== k) tl.to(s, { opacity: 0.25, duration: 0.25 }, t + 1.5); });
  tl.fromTo(ids[k], { scale: 1 }, { scale: 1.2, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out" }, t + 1.5);
  sfx(t + 1.5, "ding"); burst(t + 1.6, objs[k][1] + 150, 790, ["⭐", "✨"], 7, 200);
  look(t + 1.5, (k - 1) * 22, -12); mood(t + 1.5, "happy"); jump(t + 1.6, 110);
  say(t + 1.6, objs[k][2] + "!", 1.7, 110);
  ids.forEach((s, i) => { if (i !== k) tl.to(s, { opacity: 1, duration: 0.25 }, t + 3.4); });
});
ids.forEach(s => hide(s, 14.9));
endCard(15.6, "More shapes with<br><b style='color:#ff6f9c'>Lumi</b> tomorrow! 💖");
