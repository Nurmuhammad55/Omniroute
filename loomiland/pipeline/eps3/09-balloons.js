// Count to 10 with balloons, then the balloons lift Lumi up!
DUR = 17.6;
onStage();
hookSay("Count to 10! 🎈", 1.3, 112);
const COLS = ["#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c", "#4dabf7", "#9775fa", "#f783ac", "#ff6b6b", "#38d9a9", "#748ffc"];
const pos = [[60, 540], [255, 520], [450, 540], [645, 520], [840, 540], [60, 790], [255, 770], [450, 790], [645, 770], [840, 790]];
const bs = [];
COLS.forEach((c, i) => {
  const t = 1.3 + i * 0.8;
  const s = art(BALLOON(c, i + 1), pos[i][0], pos[i][1], 180);
  bs.push(s);
  tl.fromTo(s, { y: 400, opacity: 0, scale: 0.4 }, { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" }, t);
  sfx(t + 0.1, "pop", 0.75 + i * 0.07);
  talk(t + 0.05, 1, 18); look(t, (pos[i][0] - 450) / 30, -20, 0.2);
  for (let k = t + 0.5; k < 14.6; k += 1.6) tl.fromTo(s, { rotation: -5, transformOrigin: "50% 90%" }, { rotation: 5, duration: 0.8, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, k);
});
const t1 = 9.6;
say(t1, "<em style='color:#ffd43b'>10</em> balloons! 🎉", 1.5, 112); jump(t1, 110); sfx(t1, "sparkle"); look(t1, 0, 0);
const t2 = 11.3;
say(t2, "Uh-oh… Lumi is flying! 😮", 1.9, 92); mood(t2, "think");
bs.forEach((s, i) => {
  const dx = 450 - pos[i][0] + (i % 5 - 2) * 40, dy = 840 - pos[i][1] - (i < 5 ? 90 : 0);
  tl.to(s, { x: dx, y: dy, duration: 0.5, ease: "power2.inOut" }, t2 + 0.1);
  tl.to(s, { y: dy - 420, duration: 1.0, ease: "sine.inOut", yoyo: true, repeat: 1 }, t2 + 0.8);
});
tl.to("#lumi-wrap", { y: -420, duration: 1.0, ease: "sine.inOut", yoyo: true, repeat: 1 }, t2 + 0.8); sfx(t2 + 0.8, "whoosh"); sfx(t2 + 1.8, "whoosh", 0.8);
squash(t2 + 2.8); sfx(t2 + 2.8, "boing"); mood(t2 + 2.8, "happy");
hideAll(bs, 14.5);
endCard(15.0, "Count again with<br><b style='color:#ff6f9c'>Lumi</b> tomorrow! 💖");
