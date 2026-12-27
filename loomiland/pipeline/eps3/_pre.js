// Week 2 shared art and helpers (prepended to every week-2 episode).
const INK = "#3a2a3f";
Object.assign(A, {
  COW: `<path d="M24 30 L14 14 L30 24Z M76 30 L86 14 L70 24Z" fill="#e9d3a7"/><ellipse cx="14" cy="40" rx="11" ry="6" fill="#f2f2f2" stroke="${INK}" stroke-width="2"/><ellipse cx="86" cy="40" rx="11" ry="6" fill="#f2f2f2" stroke="${INK}" stroke-width="2"/><ellipse cx="50" cy="50" rx="32" ry="34" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M28 30 C36 24 44 30 40 40 C34 46 24 40 28 30Z M66 52 C76 48 82 58 76 64 C68 68 62 60 66 52Z" fill="${INK}"/><circle cx="38" cy="46" r="4" fill="${INK}"/><circle cx="62" cy="46" r="4" fill="${INK}"/><ellipse cx="50" cy="70" rx="22" ry="14" fill="#ffb3c6" stroke="${INK}" stroke-width="2"/><ellipse cx="42" cy="70" rx="3.5" ry="4.5" fill="#c2255c"/><ellipse cx="58" cy="70" rx="3.5" ry="4.5" fill="#c2255c"/>`,
  DOG: `<ellipse cx="20" cy="46" rx="12" ry="24" fill="#8a5a32" transform="rotate(15 20 46)"/><ellipse cx="80" cy="46" rx="12" ry="24" fill="#8a5a32" transform="rotate(-15 80 46)"/><circle cx="50" cy="50" r="30" fill="#d4a373"/><ellipse cx="50" cy="66" rx="17" ry="13" fill="#f6e2c8"/><ellipse cx="50" cy="59" rx="7" ry="5" fill="${INK}"/><circle cx="39" cy="44" r="4" fill="${INK}"/><circle cx="61" cy="44" r="4" fill="${INK}"/><path d="M44 68 Q50 74 56 68" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M47 72 Q50 84 53 72Z" fill="#ff8fab"/>`,
  CAT: `<path d="M22 40 L24 12 L44 28Z M78 40 L76 12 L56 28Z" fill="#ffa94d"/><path d="M27 32 L28 20 L37 28Z M73 32 L72 20 L63 28Z" fill="#ffc9d6"/><ellipse cx="50" cy="54" rx="32" ry="28" fill="#ffa94d"/><path d="M42 30 L44 38 M50 28 L50 37 M58 30 L56 38" stroke="#e8590c" stroke-width="3" stroke-linecap="round"/><ellipse cx="38" cy="50" rx="4.5" ry="6" fill="${INK}"/><ellipse cx="62" cy="50" rx="4.5" ry="6" fill="${INK}"/><path d="M46 60 L54 60 L50 65Z" fill="#ff6b9a"/><path d="M50 65 Q46 70 42 67 M50 65 Q54 70 58 67" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M10 56 L32 60 M10 66 L32 64 M90 56 L68 60 M90 66 L68 64" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`,
  EGG_TOP: `<path d="M20 55 C20 30 33 17 50 17 C67 17 80 30 80 55 L73 49 L66 56 L58 48 L50 56 L42 48 L34 56 L27 49Z" fill="#fff4dc" stroke="#e0c48f" stroke-width="2" stroke-linejoin="round"/><circle cx="38" cy="32" r="3.5" fill="#f3d9a6"/><circle cx="60" cy="38" r="2.5" fill="#f3d9a6"/>`,
  EGG_BOT: `<path d="M20 55 L27 49 L34 56 L42 48 L50 56 L58 48 L66 56 L73 49 L80 55 C80 80 67 93 50 93 C33 93 20 80 20 55Z" fill="#fff4dc" stroke="#e0c48f" stroke-width="2" stroke-linejoin="round"/><circle cx="64" cy="74" r="3" fill="#f3d9a6"/><circle cx="40" cy="80" r="2.5" fill="#f3d9a6"/>`,
  CHICK: `<circle cx="50" cy="56" r="30" fill="#ffe066"/><path d="M50 26 C46 18 50 12 54 14 C52 18 54 22 50 26Z" fill="#ffd43b"/><ellipse cx="22" cy="62" rx="8" ry="13" fill="#ffd43b" transform="rotate(25 22 62)"/><ellipse cx="78" cy="62" rx="8" ry="13" fill="#ffd43b" transform="rotate(-25 78 62)"/><circle cx="40" cy="50" r="4" fill="${INK}"/><circle cx="60" cy="50" r="4" fill="${INK}"/><path d="M44 58 L56 58 L50 66Z" fill="#ff922b"/><ellipse cx="33" cy="62" rx="5" ry="3" fill="#ffa8c5"/><ellipse cx="67" cy="62" rx="5" ry="3" fill="#ffa8c5"/>`,
  TURTLE: `<ellipse cx="22" cy="74" rx="8" ry="6" fill="#8ce99a"/><ellipse cx="74" cy="76" rx="8" ry="6" fill="#8ce99a"/><circle cx="84" cy="56" r="12" fill="#8ce99a"/><circle cx="87" cy="53" r="2.5" fill="${INK}"/><path d="M83 61 Q87 63 91 60" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M14 70 C14 40 30 30 48 30 C66 30 76 44 76 70Z" fill="#40c057"/><path d="M30 70 L36 46 L48 40 L60 46 L64 70 M36 46 L22 60 M60 46 L72 58 M48 40 L48 30" stroke="#2b8a3e" stroke-width="3" fill="none"/><rect x="12" y="66" width="66" height="7" rx="3" fill="#2b8a3e"/>`,
  DINO: `<path d="M20 88 C16 60 30 50 48 52 C52 30 66 18 80 22 C90 26 90 40 80 44 C72 46 68 50 68 60 C70 76 64 88 56 90Z" fill="#69db7c"/><path d="M50 52 L54 42 L58 50 L62 40 L66 48" fill="#ffd43b"/><path d="M20 88 L8 80 L22 76Z" fill="#69db7c"/><circle cx="78" cy="30" r="3.5" fill="${INK}"/><path d="M78 38 Q84 40 88 36" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="74" rx="10" ry="8" fill="#b2f2bb"/>`,
  BOWL: `<ellipse class="liq" cx="50" cy="46" rx="40" ry="9" fill="#f1f3f5"/><path d="M8 46 Q10 90 50 90 Q90 90 92 46 Q92 56 50 56 Q8 56 8 46Z" fill="#74c0fc"/><path d="M8 46 Q10 90 50 90 Q90 90 92 46" stroke="#1c7ed6" stroke-width="3" fill="none"/><ellipse cx="50" cy="46" rx="42" ry="10" fill="none" stroke="#1c7ed6" stroke-width="3"/><path d="M70 6 L56 44" stroke="#c4843a" stroke-width="5" stroke-linecap="round"/>`,
  SUNGLASSES: `<rect x="6" y="36" width="38" height="28" rx="12" fill="#212529"/><rect x="56" y="36" width="38" height="28" rx="12" fill="#212529"/><path d="M44 46 Q50 40 56 46" stroke="#212529" stroke-width="5" fill="none"/><path d="M12 42 L22 42" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/><path d="M62 42 L72 42" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>`,
  UMBRELLA: `<path d="M50 50 L50 86 Q50 96 40 94" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M6 50 Q50 -2 94 50 Q83 42 72 50 Q61 42 50 50 Q39 42 28 50 Q17 42 6 50Z" fill="#ff6b6b"/><path d="M50 10 Q38 30 28 50 Q39 42 50 50Z M50 10 Q62 30 72 50 Q83 42 94 50 Q80 22 50 10Z" fill="#ffd43b" opacity=".9"/><circle cx="50" cy="8" r="3" fill="${INK}"/>`,
  SCARF: `<path d="M10 30 Q50 52 90 30 L88 48 Q50 70 12 48Z" fill="#e5323b"/><path d="M62 52 L70 92 L52 92 L48 58Z" fill="#c92a2a"/><path d="M54 92 L54 98 M60 92 L60 98 M66 92 L66 98" stroke="#c92a2a" stroke-width="3"/>`,
});
const BALLOON = (c, n) => `<path d="M50 72 Q44 86 52 98 Q58 110 50 124" stroke="#868e96" stroke-width="2" fill="none"/><ellipse cx="50" cy="40" rx="28" ry="34" fill="${c}"/><path d="M45 73 L55 73 L50 66Z" fill="${c}"/><ellipse cx="38" cy="26" rx="6" ry="10" fill="#fff" opacity=".45" transform="rotate(-20 38 26)"/><text x="50" y="52" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-weight="800" font-size="34" fill="#fff" stroke="${INK}" stroke-width="2.5" paint-order="stroke">${n}</text>`;
const BLOB = c => `<circle cx="50" cy="50" r="40" fill="${c}"/><ellipse cx="36" cy="34" rx="9" ry="13" fill="#fff" opacity=".4" transform="rotate(-30 36 34)"/>`;

// The question is already on screen in frame 0 (no fade-in), so the very first frame works as a hook.
function hookSay(html, dur = 2, size = 100) {
  const id = uid("hook");
  el(`<div id="${id}" class="abs say" style="font-size:${size}px;opacity:1">${html}</div>`);
  tl.fromTo("#" + id, { scale: 1, opacity: 1 }, { scale: 1.07, duration: 0.35, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.05);
  sfx(0.05, "pop", 1.1);
  if (dur) tl.to("#" + id, { opacity: 0, y: -40, duration: 0.3 }, dur);
  return "#" + id;
}
// Lumi is already standing on stage at frame 0.
function onStage() { squash(0.02); wave(0.25, 2); talk(0.25, 2); }
// show an art piece already visible at frame 0
function shown(sel) { document.querySelector(sel).style.opacity = 1; }
// full-stage colour tint behind Lumi
function tint() {
  el(`<div id="tint" class="abs" style="left:0;top:0;width:1080px;height:1920px;opacity:0"></div>`);
  scene.insertBefore(document.getElementById("tint"), scene.firstChild);
  return "#tint";
}
// two choices; after `rev` seconds the right one grows and the wrong one fades
function choice(t, left, right, correct, rev = 2.4, instant = false) {
  const a = art(left, 110, 600, 360), b = art(right, 610, 600, 360);
  if (instant) { shown(a); shown(b); }
  else { pop(a, t); pop(b, t + 0.15); sfx(t, "pop", 0.9); sfx(t + 0.15, "pop", 1.0); }
  const [ok, no] = correct === 0 ? [a, b] : [b, a];
  const r = t + rev;
  tl.to(no, { opacity: 0.2, scale: 0.8, duration: 0.3 }, r);
  tl.fromTo(ok, { scale: 1 }, { scale: 1.18, duration: 0.25, ease: "back.out(3)" }, r);
  burst(r + 0.05, correct === 0 ? 290 : 790, 780, ["⭐", "✨", "💖"], 8, 230); sfx(r, "ding");
  const mark = uid("ok");
  el(`<div id="${mark}" class="abs hide" style="left:${correct === 0 ? 380 : 880}px;top:580px;font-size:110px">✅</div>`);
  pop("#" + mark, r + 0.1);
  return [a, b, "#" + mark];
}
const hideAll = (sels, t) => sels.forEach(s => hide(s, t));
// things that fall like rain or snow, only between t0 and t1
function weatherFx(t0, t1, chars, n = 30, size = 34) {
  const ds = makeFx(n, 0, -260, 1080, 200, chars, size, 14);
  ds.forEach((d, i) => {
    for (let t = t0 + (i % 10) * 0.12; t < t1 - 0.3; t += 1.3) {
      tl.fromTo(d, { y: 0, x: 0, opacity: 0.95 }, { y: 2150, x: (rnd() - 0.5) * 120, duration: 1.3, ease: "none", immediateRender: false }, t);
    }
    tl.set(d, { opacity: 0 }, t1);
  });
}
