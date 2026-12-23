// Who's hiding? Guess the animal from its shadow.
DUR = 18;
enter(0);
say(0.5, "Who is hiding? 🔍", 1.8);
const rounds = [["FROG", "🐸", A.FROG], ["DUCK", "🐤", A.DUCK], ["PIGGY", "🐷", A.PIGGY]];
rounds.forEach(([name, emo, svg], i) => {
  const t = 2.6 + i * 4.3;
  const s = art(svg, 290, 560, 500);
  const q = say(t, "Guess! 🤔", 1.7, 110);
  tl.set(s, { filter: "brightness(0)", opacity: 0 }, 0);
  pop(s, t, "back.out(2)"); sfx(t, "whoosh");
  tl.fromTo(s, { rotation: -4, transformOrigin: "50% 80%" }, { rotation: 4, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, t + 0.5);
  mood(t + 0.4, "think"); talk(t + 0.5, 1);
  const r = t + 2.0;
  tl.to(s, { filter: "brightness(1)", duration: 0.35 }, r);
  tl.fromTo(s, { scale: 1 }, { scale: 1.12, duration: 0.18, yoyo: true, repeat: 1 }, r);
  sfx(r, "ding"); burst(r + 0.1, 540, 810, ["⭐", "✨"], 8, 260);
  say(r + 0.15, `It's a <em style="color:#ff6f9c">${name}!</em> ${emo}`, 1.9, 104);
  mood(r, "happy"); jump(r + 0.1, 120); talk(r + 0.2, 2, 20);
  hide(s, t + 4.0);
});
endCard(15.6, "Guess more with<br><b style='color:#ff6f9c'>Lumi</b> tomorrow! 💖");
