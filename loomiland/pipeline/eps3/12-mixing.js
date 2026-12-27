// Colour mixing in Lumi's bowl: red + yellow, blue + yellow, red + blue.
DUR = 16.4;
onStage();
const bowl = art(A.BOWL, 340, 640, 400); shown(bowl);
const R = [["#ff4757", "RED", "#ffd43b", "YELLOW", "#ff922b", "ORANGE", "🧡"],
           ["#339af0", "BLUE", "#ffd43b", "YELLOW", "#51cf66", "GREEN", "💚"],
           ["#ff4757", "RED", "#339af0", "BLUE", "#9c36b5", "PURPLE", "💜"]];
R.forEach(([c1, n1, c2, n2, c3, n3, h], i) => {
  const t = i * 4.5;
  const q = `<em style="color:${c1}">${n1}</em> + <em style="color:${c2}">${n2}</em> = ?`;
  if (i === 0) hookSay(q, 2.4, 96); else say(t, q, 2.4, 96);
  const a = art(BLOB(c1), 90, 560, 220), b = art(BLOB(c2), 770, 560, 220);
  if (i === 0) { shown(a); shown(b); } else { pop(a, t); pop(b, t + 0.15); sfx(t, "pop"); sfx(t + 0.15, "pop", 1.1); }
  const m = t + 1.0;
  tl.to(a, { x: 340, y: 160, scale: 0.35, duration: 0.55, ease: "power2.in" }, m);
  tl.to(b, { x: -340, y: 160, scale: 0.35, duration: 0.55, ease: "power2.in" }, m + 0.15);
  tl.to([a, b], { opacity: 0, duration: 0.1 }, m + 0.7);
  sfx(m + 0.55, "splash"); sfx(m + 0.7, "splash", 1.2);
  tl.to(bowl + " .liq", { attr: { fill: c3 }, duration: 0.6 }, m + 0.7);
  tl.fromTo(bowl, { rotation: -5, transformOrigin: "50% 80%" }, { rotation: 5, duration: 0.15, yoyo: true, repeat: 3, immediateRender: false }, m + 0.75);
  mood(m, "think"); look(m, 0, -20);
  const r = t + 2.5;
  const res = art(BLOB(c3), 410, 500, 260);
  pop(res, r, "back.out(3)"); burst(r + 0.05, 540, 630, ["✨", "⭐", h], 10, 260); sfx(r, "ding");
  say(r + 0.1, `<em style="color:${c3}">${n3}!</em> ${h}`, 1.7, 120);
  mood(r, "happy"); jump(r + 0.15, 120); talk(r + 0.2, 2, 20); look(r, 0, 0);
  hide(res, t + 4.25);
  if (i < 2) tl.to(bowl + " .liq", { attr: { fill: "#f1f3f5" }, duration: 0.3 }, t + 4.25);
});
hide(bowl, 13.8);
endCard(14.0, "Mix more colors with<br><b style='color:#ff6f9c'>Lumi</b>! 💖");
