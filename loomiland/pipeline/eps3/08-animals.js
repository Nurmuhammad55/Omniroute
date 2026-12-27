// Animal sounds: who says MOO / WOOF / MEOW? Pick the right animal.
DUR = 17;
onStage();
const R = [
  ["MOO", "moo", A.COW, A.CAT, 0, "the COW! 🐮"],
  ["WOOF", "woof", A.FISH, A.DOG, 1, "the DOG! 🐶"],
  ["MEOW", "meow", A.CAT, A.PIGGY, 0, "the CAT! 🐱"],
];
R.forEach(([word, snd, l, r, c, ans], i) => {
  const t = i * 4.6;
  const q = `Who says <em style="color:#ffd43b">${word}?</em> 🔊`;
  if (i === 0) hookSay(q, 2.5, 104); else say(t, q, 2.5, 104);
  sfx(t + 0.35, snd); sfx(t + 1.5, snd);
  mood(t + 0.4, "think"); talk(t + 0.4, 1);
  const els = choice(t + 0.2, l, r, c, 2.5, i === 0);
  say(t + 2.8, `It's ${ans}`, 1.6, 100);
  mood(t + 2.7, "happy"); jump(t + 2.8, 120); talk(t + 2.9, 2, 20);
  hideAll(els, t + 4.3);
});
endCard(14.4, "Which animal is next?<br>Follow <b style='color:#ff6f9c'>Lumi</b>! 💖");
