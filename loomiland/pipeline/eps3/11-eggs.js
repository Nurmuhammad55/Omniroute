// What's inside the egg? Three surprise baby animals.
DUR = 16.4;
onStage();
const R = [[A.CHICK, "a baby CHICK! 🐥"], [A.TURTLE, "a baby TURTLE! 🐢"], [A.DINO, "a baby DINO! 🦖"]];
R.forEach(([svg, ans], i) => {
  const t = i * 4.5;
  if (i === 0) hookSay("What's inside the egg? 🥚", 2.2, 96); else say(t, i === 1 ? "And this egg? 🤔" : "The BIGGEST egg! 😮", 2.2, 100);
  const sz = i === 2 ? 470 : 420, x = 540 - sz / 2, y = 520;
  const top = art(A.EGG_TOP, x, y, sz), bot = art(A.EGG_BOT, x, y, sz);
  if (i === 0) { shown(top); shown(bot); } else { pop(top, t); pop(bot, t); sfx(t, "whoosh"); }
  [t + 0.8, t + 1.6].forEach((w, k) => {
    tl.fromTo([top, bot], { rotation: -7, transformOrigin: "50% 90%" }, { rotation: 7, duration: 0.09, yoyo: true, repeat: 5, ease: "sine.inOut", immediateRender: false }, w);
    tl.set([top, bot], { rotation: 0 }, w + 0.55);
    sfx(w, "crack", 1 + k * 0.1);
  });
  mood(t + 0.8, "think"); look(t + 0.8, 0, -24);
  const r = t + 2.4;
  tl.to(top, { y: -260, rotation: -35, opacity: 0, duration: 0.6, ease: "power2.out" }, r); sfx(r, "bang");
  const c = art(svg, 540 - 160, 540, 320);
  tl.fromTo(c, { y: 140, scale: 0.3, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2.5)" }, r + 0.05);
  burst(r + 0.1, 540, 700, ["✨", "⭐", "💖"], 10, 260); sfx(r + 0.15, "ding");
  say(r + 0.2, `It's ${ans}`, 1.7, 96); mood(r, "happy"); jump(r + 0.2, 120); talk(r + 0.3, 2, 20); look(r, 0, 0);
  hideAll([top, bot, c], t + 4.25);
});
endCard(14.0, "More surprises with<br><b style='color:#ff6f9c'>Lumi</b>! 💖");
