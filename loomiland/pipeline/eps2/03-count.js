// How many carrots? Count to 5, then Lumi eats one.
DUR = 18;
enter(0);
say(0.5, "How many carrots? 🥕", 2.1);
const xs = [70, 260, 450, 640, 830];
const cs = xs.map(x => art(A.CARROT, x, 620, 180));
const nums = [];
xs.forEach((x, i) => {
  const t = 2.8 + i * 0.85;
  drop(cs[i], t);
  nums.push(bigText(t + 0.3, String(i + 1), "#ff922b", 170, 840, 0.6));
  sfx(t + 0.3, "pop", 1 + i * 0.12);
  look(t, (i - 2) * 14, -12); talk(t + 0.3, 1);
});
const five = bigText(7.3, "5 carrots! 🎉", "#ff922b", 130, 340, 1.6);
jump(7.3, 150, 2); look(7.3, 0, 0);
say(9.2, "Lumi is hungry... 😋", 1.6);
// Lumi eats the last carrot
tl.to(cs[4], { x: -380, y: 700, scale: 0.4, duration: 0.6, ease: "power2.in" }, 10.9);
tl.to(cs[4], { opacity: 0, duration: 0.1 }, 11.5);
talk(11.4, 4, 24); [11.5, 11.75, 12.0].forEach(t => sfx(t, "pop", 0.6));
say(12.4, "Now how many? 🤔", 1.6);
mood(12.4, "think");
bigText(14.1, "4!", "#ff922b", 260, 300, 1.2); sfx(14.1, "ding"); mood(14.1, "happy"); jump(14.1, 130);
cs.slice(0, 4).forEach((c, i) => hide(c, 15.2 + i * 0.05));
endCard(15.6, "Count more with<br><b style='color:#ff6f9c'>Lumi</b> tomorrow! 💖");
