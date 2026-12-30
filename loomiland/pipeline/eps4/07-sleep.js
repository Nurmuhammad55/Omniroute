// Help Lumi fall asleep. Finger = pillow. A noisy owl wakes her; a star becomes a night light.
DUR = 23.5;
FX0 = 560; FY0 = 1395;
window.NOBLINK = [9.0, 21.7];
gsap.set("#lumi-wrap", { x: -180 }); POS.x = -180;
overlay("night", "background:rgba(10,10,40,.35)");
const moon = actor("🌙", 760, 360, 190); gsap.set(moon, { opacity: 1 });
tl.fromTo(moon, { rotation: -8 }, { rotation: 8, duration: 2, yoyo: true, repeat: 11, ease: "sine.inOut", immediateRender: false }, 0);
title("Help Lumi<br>fall asleep 🌙😴", 3.8, 100);
finger(0, 2.8, { hy: 1590 });
// sleepy Lumi yawns and rubs her eyes
tl.to("#eyes", { scaleY: 0.45, svgOrigin: "250 320", duration: 0.5, yoyo: true, repeat: 3 }, 0.3);
tl.to("#mouth-open", { attr: { ry: 30 }, duration: 0.5, yoyo: true, repeat: 1, repeatDelay: 0.4 }, 0.6); sfx(0.6, "whoosh", 0.5);
tl.to(AL, { x: 70, y: -40, rotation: -30, svgOrigin: SH_L, duration: 0.25, yoyo: true, repeat: 3 }, 1.8);
bubble(2.0, "So sleepy... 🥱", 330, 1040, 1.8, 60);
tl.fromTo(SVG, { x: -3 }, { x: 3, duration: 0.06, yoyo: true, repeat: 14, ease: "none", immediateRender: false }, 3.0);
bubble(3.2, "and cold 🥶", 330, 1040, 1.3, 60);
// a pillow! she toddles over
surprise(4.6); mood(4.6, "happy"); look(4.6, 30, 15);
bubble(4.8, "A pillow! 😍", 330, 1020, 1.3, 64);
walk(5.6, 90, 1.0);
// lies down with head on the finger
const ld = 7.0;
tl.to("#lumi-wrap", { rotation: 72, transformOrigin: "50% 100%", x: "-=30", y: "-=40", duration: 0.7, ease: "power2.inOut" }, ld);
sfx(ld + 0.5, "boing", 0.6);
tl.to(BODY, { scaleY: 0.95, svgOrigin: "250 540", duration: 0.3, yoyo: true, repeat: 1 }, ld + 0.7);
tl.to("#eyes", { scaleY: 0.1, svgOrigin: "250 320", duration: 0.6 }, 9.0);
mood(9.0, "happy");
// finger rocks gently, zzz floats
tl.fromTo("#fwrap", { y: 0 }, { y: 10, duration: 0.9, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, 9.0);
const zz = (t) => { const z = actor("💤", 560, 1060, 90); tl.fromTo(z, { opacity: 0, y: 0, x: 0 }, { opacity: 1, y: -180, x: 60, duration: 1.4, immediateRender: false }, t); tl.to(z, { opacity: 0, duration: 0.3 }, t + 1.4); };
zz(9.4); zz(10.4);
// the owl hoots! Lumi wakes up and cries
const owl = actor("🦉", 1100, 640, 170);
tl.set(owl, { opacity: 1 }, 10.6);
tl.to(owl, { x: -260, duration: 0.6, ease: "power2.out" }, 10.6);
const ho = 11.6;
sfx(ho, "moo", 1.6); sfx(ho + 0.4, "moo", 1.7);
tl.to(owl, { scale: 1.2, duration: 0.15, yoyo: true, repeat: 3 }, ho);
bigText(ho, "HOO! HOO!", "#ffd166", 130, 520, 1.2);
tl.to("#eyes", { scaleY: 1.2, duration: 0.15 }, ho + 0.1);
tl.fromTo("#lumi-wrap", { y: "-=0" }, { y: "-=50", duration: 0.12, yoyo: true, repeat: 1, immediateRender: false }, ho + 0.1);
cry(ho + 0.5, 1.6);
bubble(ho + 0.6, "I can't sleep 😢", 380, 1000, 1.6, 60);
// the owl is sorry: "shh"
tl.to(owl, { rotation: -15, duration: 0.3, yoyo: true, repeat: 1 }, 13.6);
bubble(13.6, "Oops! Shh... 🦉🤫", 820, 480, 1.6, 58);
// a falling star becomes a night light on the finger
const star = actor("⭐", 900, 200, 90);
tl.set(star, { opacity: 1 }, 15.2);
tl.to(star, { x: -60, y: FY0 - 300, rotation: 360, duration: 0.8, ease: "power2.in" }, 15.2);
sfx(15.2, "whoosh", 1.4); sfx(16.0, "sparkle"); burst(16.0, 900, FY0 - 80, ["✨"], 6, 120);
el(`<div id="glow" class="abs" style="left:600px;top:1100px;width:600px;height:500px;border-radius:50%;background:radial-gradient(rgba(255,230,150,.45),rgba(255,230,150,0) 70%);opacity:0"></div>`);
tl.to("#glow", { opacity: 1, duration: 0.6 }, 16.0);
mood(16.2, "happy"); look(16.2, 20, -10);
bubble(16.3, "So pretty! ✨", 380, 1000, 1.4, 62);
// goodnight kiss, and back to sleep
const kissE = actor("😘", 640, 1080, 100);
tl.fromTo(kissE, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(3)", immediateRender: false }, 17.8); tl.to(kissE, { opacity: 0, duration: 0.25 }, 18.8);
sfx(17.9, "kiss"); burst(18.0, 760, FY0, ["💖"], 5, 120);
tl.to("#eyes", { scaleY: 0.1, duration: 0.6 }, 18.6);
tl.fromTo("#fwrap", { y: 0 }, { y: 10, duration: 0.9, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, 18.6);
zz(18.9); zz(19.9);
say(19.9, "Good night!<br>Thank you 💖", 1.9, 96);
endCard(21.8, "Sleep with Lumi<br>again tomorrow? 🌙💖");
gsap.set("#sub", { top: 760 }); gsap.set("#tap", { top: 840 });
