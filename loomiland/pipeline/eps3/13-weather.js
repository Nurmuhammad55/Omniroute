// Weather: sunny, rainy, snowy. What does Lumi need?
DUR = 17.6;
onStage();
const T = tint();
const body = document.getElementById("lumi-body");
body.insertAdjacentHTML("beforeend",
  `<g id="glasses" opacity="0" transform="translate(130 262) scale(2.4)">${A.SUNGLASSES}</g>` +
  `<g id="scarf2" opacity="0"><path d="M90 470 Q250 540 410 470 L405 505 Q250 570 95 505Z" fill="#e5323b"/><path d="M330 500 L350 600 L310 600 L300 510Z" fill="#c92a2a"/></g>`);
const R = [
  ["It's <em style='color:#ffd43b'>SUNNY!</em> ☀️", "#ffd86b", 0.28, null, A.SUNGLASSES, A.UMBRELLA, 0, "Sunglasses! 😎", "#glasses"],
  ["It's <em style='color:#74c0fc'>RAINY!</em> 🌧️", "#8aa4c8", 0.42, ["💧"], A.SCARF, A.UMBRELLA, 1, "An umbrella! ☂️", "umb"],
  ["It's <em style='color:#fff'>SNOWY!</em> ❄️", "#dbe9ff", 0.5, ["❄️"], A.SUNGLASSES, A.SCARF, 1, "A warm scarf! 🧣", "#scarf2"],
];
R.forEach(([q, col, op, fx, l, r, c, ans, wear], i) => {
  const t = i * 5;
  if (i === 0) { hookSay(q, 1.2, 110); Object.assign(document.querySelector(T).style, { background: col, opacity: op }); }
  else { say(t, q, 1.2, 110); tl.set(T, { background: col }, t); tl.to(T, { opacity: op, duration: 0.4 }, t); }
  if (i === 0) { tl.fromTo("#sun", { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.3, duration: 0.5, yoyo: true, repeat: 3, immediateRender: false }, 0.1); }
  if (i === 1) tl.to(["#sun", "#rays"], { opacity: 0.15, duration: 0.4 }, t);
  if (fx) weatherFx(t, t + 4.95, fx, 30, i === 1 ? 40 : 34);
  if (i === 1) sfx(t, "whoosh", 0.6);
  say(t + 1.3, "What does Lumi need? 🤔", 1.5, 88);
  mood(t + 1.3, "think"); talk(t + 1.35, 2);
  const els = choice(t + 1.3, l, r, c, 1.4);
  const w = t + 3.0;
  say(w, ans, 1.7, 104);
  hideAll(els, t + 3.4);
  if (wear === "umb") {
    const u = art(A.UMBRELLA, 280, 560, 520); pop(u, t + 3.4); sfx(t + 3.4, "whoosh");
    hide(u, t + 4.85);
  } else {
    tl.to(wear, { opacity: 1, duration: 0.25 }, t + 3.4); sfx(t + 3.4, "sparkle");
    tl.to(wear, { opacity: 0, duration: 0.2 }, t + 4.85);
  }
  mood(w, "happy"); jump(t + 3.5, 100); talk(w + 0.2, 2, 20);
});
tl.to(T, { opacity: 0, duration: 0.4 }, 14.9); tl.to(["#sun", "#rays"], { opacity: 1, duration: 0.4 }, 14.9);
endCard(15.2, "What's the weather today?<br>Tell <b style='color:#ff6f9c'>Lumi</b>! 💖");
