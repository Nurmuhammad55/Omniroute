// BIG or small? Opposites.
DUR = 18;
enter(0);
say(0.5, "BIG or small? 🤔", 1.9);
const pairs = [[A.APPLE, "apple"], [A.STAR, "star"]];
pairs.forEach(([svg, name], i) => {
  const t = 2.6 + i * 3.6;
  const b = art(svg, 80, 560, 400), s = art(svg, 700, 760, 150);
  pop(b, t); sfx(t, "boing", 0.7);
  pop(s, t + 0.6); sfx(t + 0.6, "pop", 1.6);
  const lb = label("BIG", 280, 960, 400), ls = label("small", 775, 960, 300);
  tl.fromTo(lb, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1.25, duration: 0.4, ease: "back.out(3)" }, t + 1.0);
  tl.fromTo(ls, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(3)" }, t + 1.6);
  look(t + 0.9, -22, -12); look(t + 1.6, 22, -6); talk(t + 1.0, 1, 24); talk(t + 1.6, 1, 8);
  [b, s, lb, ls].forEach(x => hide(x, t + 3.2));
});
// Lumi grows and shrinks
say(9.9, "Lumi is BIG! 🙌", 1.6);
tl.to("#lumi-wrap", { scale: 1.45, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(2)" }, 10.0); sfx(10.0, "boing", 0.6);
wave(10.3, 2);
say(11.8, "Lumi is small! 🤏", 1.6);
tl.to("#lumi-wrap", { scale: 0.5, duration: 0.5, ease: "back.out(2)" }, 11.9); sfx(11.9, "pop", 1.8);
talk(12.2, 2, 10);
tl.to("#lumi-wrap", { scale: 1, duration: 0.5, ease: "elastic.out(1,0.5)" }, 13.6); sfx(13.6, "sparkle");
say(13.7, "Show me BIG arms! 💪", 1.6, 92);
endCard(15.6, "More opposites with<br><b style='color:#ff6f9c'>Lumi</b> tomorrow! 💖");
