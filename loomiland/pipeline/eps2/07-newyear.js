// Snowy New Year countdown.
DUR = 18;
// snow
const flakes = makeFx(40, 0, -200, 1080, 300, ["❄️"], 26, 30);
flakes.forEach((f, i) => {
  const t0 = (i % 10) * 0.35;
  for (let t = t0; t < DUR; t += 4) {
    tl.fromTo(f, { y: 0, x: 0, opacity: 0.9 }, { y: 2100, x: (rnd() - 0.5) * 200, opacity: 0.9, duration: 4, ease: "none" }, t);
  }
});
// snowy ground and scarf
el(`<svg id="snowground" class="abs hide" style="left:0;top:1400px" width="1080" height="520" viewBox="0 0 1080 520"><path d="M-60 120 Q540 -40 1140 120 L1140 520 L-60 520Z" fill="#ffffff"/><path d="M-60 210 Q540 90 1140 210 L1140 520 L-60 520Z" fill="#eaf4ff"/></svg>`);
scene.insertBefore(document.getElementById("snowground"), scene.firstChild);
document.getElementById("stage").insertBefore(document.getElementById("snowground"), document.getElementById("fl1"));
tl.to("#snowground", { opacity: 1, duration: 2.5 }, 0.5);
document.getElementById("lumi-body").insertAdjacentHTML("beforeend",
  `<g id="scarf" opacity="0"><path d="M90 470 Q250 540 410 470 L405 505 Q250 570 95 505Z" fill="#e5323b"/><path d="M330 500 L350 600 L310 600 L300 510Z" fill="#c92a2a"/></g>`);
enter(0);
tl.to("#scarf", { opacity: 1, duration: 0.3 }, 0.6);
say(0.6, "It's snowing! ❄️", 1.8);
const sm = art(A.SNOWMAN, 700, 650, 300);
pop(sm, 2.6); sfx(2.6, "pop", 0.8);
say(2.7, "Lumi made a snowman! ⛄", 2.0, 90); jump(2.9, 120); look(2.7, 24, -10);
say(5.0, "Let's count down! 🎉", 1.6); look(5.0, 0, 0);
hide(sm, 6.5);
["3", "2", "1"].forEach((n, i) => {
  const t = 6.8 + i * 1.1;
  bigText(t, n, ["#4dabf7", "#ffd43b", "#ff6f9c"][i], 380, 560, 0.9);
  sfx(t, "pop", 0.8 + i * 0.2); talk(t, 1, 22); squash(t + 0.2);
});
const t0 = 10.2;
say(t0, "HAPPY<br><em style='color:#ffd43b'>NEW YEAR!</em> 🎆", 2.8, 120);
[[260, 650], [800, 620], [540, 900], [200, 1000], [880, 980]].forEach(([x, y], i) => {
  burst(t0 + i * 0.35, x, y, ["✨", "⭐", "💥", "🎉"][i % 4] ? ["✨", "⭐", "💖", "🎉"] : ["✨"], 10, 220);
  sfx(t0 + i * 0.35, "sparkle", 0.9 + i * 0.1);
});
jump(t0 + 0.2, 180, 3); wave(t0, 4);
sparkleRain(13.0, 1.6);
endCard(15.4, "See you next year<br>with <b style='color:#ff6f9c'>Lumi</b>! 💖");
