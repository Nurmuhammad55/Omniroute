// ABC: A is for Apple ... E is for Egg.
DUR = 17.4;
onStage();
hookSay("Let's learn <em style='color:#ff6f9c'>A B C!</em> 🔤", 1.3, 104);
const L = [["A", "Apple", A.APPLE, "#ff6b6b"], ["B", "Ball", A.BALL, "#ffa94d"], ["C", "Cat", A.CAT, "#4dabf7"],
           ["D", "Duck", A.DUCK, "#69db7c"], ["E", "Egg", A.EGG_TOP + A.EGG_BOT, "#9775fa"]];
L.forEach(([ch, word, svg, col], i) => {
  const t = 1.4 + i * 2.7;
  const id = uid("let");
  el(`<div id="${id}" class="abs big hide" style="left:70px;top:520px;width:420px;font-size:380px;color:${col}">${ch}</div>`);
  pop("#" + id, t, "back.out(3)"); sfx(t, "pop", 0.9 + i * 0.08); talk(t, 1, 20);
  const a = art(svg, 560, 590, 360);
  pop(a, t + 0.5); sfx(t + 0.5, "pop", 1.1);
  const w = uid("w");
  el(`<div id="${w}" class="abs say" style="top:340px;font-size:100px"><em style="color:${col}">${ch}</em> is for ${word}!</div>`);
  tl.fromTo("#" + w, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)" }, t + 0.9);
  sfx(t + 0.9, "ding", 0.9 + i * 0.05); talk(t + 0.95, 2); squash(t + 1.0);
  hideAll(["#" + id, a], t + 2.45); tl.to("#" + w, { opacity: 0, duration: 0.25 }, t + 2.45);
});
endCard(15.0, "Next letters with<br><b style='color:#ff6f9c'>Lumi</b> soon! 💖");
