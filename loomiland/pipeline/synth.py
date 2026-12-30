"""Synthesize a cheerful kids' music bed + timed sound effects, numpy only.
Usage: python3 synth.py out.wav events.json duration
events.json: [[time, "pop"|"boing"|"ding"|"whoosh"|"click"|"sparkle", pitch_mult], ...]
"""
import json, sys, wave
import numpy as np

SR = 44100
out, ev_path, DUR = sys.argv[1], sys.argv[2], float(sys.argv[3])
STYLE = sys.argv[4] if len(sys.argv) > 4 else ""
N = int(SR * DUR)
mix = np.zeros(N)
rng = np.random.default_rng(3)

def add(sig, t, gain=1.0):
    i = int(t * SR)
    if i >= N: return
    j = min(N, i + len(sig))
    mix[i:j] += sig[: j - i] * gain

def tt(d): return np.arange(int(SR * d)) / SR
def midi(m): return 440.0 * 2 ** ((m - 69) / 12)

def pluck(f, d=0.5):
    t = tt(d)
    s = np.sin(2*np.pi*f*t) + 0.5*np.sin(4*np.pi*f*t) + 0.25*np.sin(6*np.pi*f*t)
    return s * np.exp(-t * 7) * np.minimum(1, t * 400)

def bell(f, d=0.6):
    t = tt(d)
    s = np.sin(2*np.pi*f*t) + 0.35*np.sin(2*np.pi*f*2.01*t) + 0.15*np.sin(2*np.pi*f*3.98*t)
    return s * np.exp(-t * 5) * np.minimum(1, t * 600)

def bass(f, d=0.45):
    t = tt(d)
    ph = (f * t) % 1.0
    tri = 4 * np.abs(ph - 0.5) - 1
    return tri * np.exp(-t * 4) * np.minimum(1, t * 300)

def hat(d=0.05):
    t = tt(d)
    n = rng.standard_normal(len(t))
    n = n - np.convolve(n, np.ones(4)/4, mode="same")  # crude highpass
    return n * np.exp(-t * 90)

# ---------- music bed: 112 bpm, C G Am F ----------
if STYLE == "soft":
    BPM = 76; beat = 60 / BPM
    prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G
    for b in range(int(DUR / beat) + 1):
        t0 = b * beat; ch = prog[(b // 4) % 4]
        if b % 4 == 0:
            pad = sum(np.sin(2*np.pi*midi(n)*tt(beat*4)) for n in ch) / 3
            env_p = np.minimum(1, tt(beat*4)*3) * np.exp(-tt(beat*4)*0.6)
            add(pad * env_p, t0, 0.10)
            add(bass(midi(ch[0] - 12), beat*2), t0, 0.22)
        for k, n in enumerate([ch[0]+12, ch[1]+12, ch[2]+12, ch[1]+12]):
            add(bell(midi(n), 0.7), t0 + k*beat/4, 0.07)
else:
  pass
if STYLE != "soft":
  pass
BPM0 = 112; beat0 = 60 / BPM0
chords = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]  # C G Am F
melody = [72, 74, 76, 79, 76, 74, 72, None, 71, 74, 79, 77, 76, None, 74, 72,
          72, 76, 81, 79, 76, 74, 72, None, 77, 76, 74, 72, 74, None, 72, None]
beat = beat0 if STYLE != "soft" else beat
nbeats = int(DUR / beat) + 1
for b in (range(nbeats) if STYLE != "soft" else []):
    t0 = b * beat
    ch = chords[(b // 4) % 4]
    if b % 2 == 0:
        add(bass(midi(ch[0] - 12)), t0, 0.35)
    add(sum(pluck(midi(n), 0.35) for n in ch) / 3, t0 + beat / 2, 0.18)
    add(hat(), t0, 0.05); add(hat(), t0 + beat / 2, 0.035)
    m = melody[b % len(melody)]
    if m: add(bell(midi(m)), t0, 0.16)

# fade music in/out
env = np.ones(N)
fi = int(0.3 * SR); fo = int(1.2 * SR)
env[:fi] = np.linspace(0, 1, fi); env[-fo:] = np.linspace(1, 0, fo)
mix *= env

# ---------- sound effects ----------
def pop(p=1.0):
    t = tt(0.09)
    f = (350 + 1400 * t / 0.09) * p
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t * 35)

def boing(p=1.0):
    t = tt(0.45)
    f = (220 + 160*np.exp(-t*6)) * p * (1 + 0.08*np.sin(2*np.pi*14*t))
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t * 6)

def ding2(p=1.0):
    a = bell(1320 * p, 1.0); b = bell(1760 * p, 1.0)
    out = a.copy(); off = int(0.08 * SR); out[off:] += b[: len(out) - off] * 0.8
    return out

def whoosh(p=1.0):
    t = tt(0.4)
    n = rng.standard_normal(len(t))
    k = 12; n = np.convolve(n, np.ones(k)/k, mode="same")
    return n * np.sin(np.pi * t / 0.4) ** 2 * 3

def click(p=1.0):
    t = tt(0.03)
    return np.sin(2*np.pi*2000*t) * np.exp(-t * 200)

def sparkle(p=1.0):
    s = np.zeros(int(SR * 0.6))
    for i, m in enumerate([84, 88, 91, 96]):
        b = bell(midi(m) * p, 0.4); o = int(i * 0.06 * SR)
        s[o:o+len(b)] += b[: len(s) - o]
    return s

def _harm(f, t, n=8):
    ph = 2*np.pi*np.cumsum(f)/SR
    return sum(np.sin(k*ph)/k for k in range(1, n+1))

def moo(p=1.0):
    t = tt(1.0)
    f = (125 - 30*t) * p * (1 + 0.02*np.sin(2*np.pi*5*t))
    s = _harm(f, t, 10)
    k = 30; s = np.convolve(s, np.ones(k)/k, mode="same")
    return s * np.minimum(1, t*6) * np.exp(-np.maximum(0, t-0.7)*10) * 3

def woof(p=1.0):
    out = np.zeros(int(SR*0.55))
    for o in (0, 0.27):
        t = tt(0.16)
        f = (420 - 900*t) * p
        b = _harm(f, t, 6) + 0.4*rng.standard_normal(len(t))
        b = np.convolve(b, np.ones(6)/6, mode="same") * np.exp(-t*18) * np.minimum(1, t*300)
        i = int(o*SR); out[i:i+len(b)] += b
    return out * 1.6

def meow(p=1.0):
    t = tt(0.75)
    f = (520 + 380*np.sin(np.pi*t/0.75)**1.5 - 120*t) * p
    s = _harm(f, t, 5)
    return s * np.sin(np.pi*t/0.75)**0.6 * 1.3

def baa(p=1.0):
    t = tt(0.8)
    f = 300 * p * (1 + 0.06*np.sin(2*np.pi*9*t))
    return _harm(f, t, 7) * np.minimum(1, t*10) * np.exp(-np.maximum(0, t-0.5)*8)

def crack(p=1.0):
    out = np.zeros(int(SR*0.3))
    for o in (0, 0.07, 0.15):
        t = tt(0.04); n = rng.standard_normal(len(t)); n = n - np.convolve(n, np.ones(3)/3, mode="same")
        i = int(o*SR); out[i:i+len(n)] += n*np.exp(-t*120)*2
    return out

def bang(p=1.0):
    t = tt(0.25); n = rng.standard_normal(len(t))
    return (n*np.exp(-t*30) + np.sin(2*np.pi*90*t)*np.exp(-t*20)) * 1.2

def splash(p=1.0):
    t = tt(0.5); n = rng.standard_normal(len(t)); n = np.convolve(n, np.ones(3)/3, mode="same")
    return n * np.exp(-t*8) * np.minimum(1, t*80) * 0.8

def buzz(p=1.0):
    t = tt(0.7)
    f = 230 * p * (1 + 0.05*np.sin(2*np.pi*7*t))
    s = _harm(f, t, 9) * (0.6 + 0.4*np.sin(2*np.pi*31*t))
    return s * np.sin(np.pi*t/0.7) * 0.5

def bonk(p=1.0):
    t = tt(0.18); f = (520 - 1400*t) * p
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t*22)

def ouch(p=1.0):
    t = tt(0.5); f = (700 - 500*t) * p
    return _harm(f, t, 4) * np.exp(-t*5) * 0.8

def kiss(p=1.0):
    t = tt(0.12); f = (900 + 2500*t) * p
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t*30)

FX = {"pop": (pop, 0.45), "boing": (boing, 0.5), "ding": (ding2, 0.35),
      "whoosh": (whoosh, 0.25), "click": (click, 0.4), "sparkle": (sparkle, 0.25),
      "moo": (moo, 0.5), "woof": (woof, 0.45), "meow": (meow, 0.4), "baa": (baa, 0.4),
      "crack": (crack, 0.4), "bang": (bang, 0.45), "splash": (splash, 0.4),
      "buzz": (buzz, 0.3), "bonk": (bonk, 0.45), "ouch": (ouch, 0.35), "kiss": (kiss, 0.4)}
for t, kind, p in json.load(open(ev_path)):
    fn, g = FX[kind]
    add(fn(p), t, g)

mix = mix / (np.max(np.abs(mix)) + 1e-9) * 0.89
pcm = (mix * 32767).astype(np.int16)
stereo = np.repeat(pcm[:, None], 2, axis=1)
with wave.open(out, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(stereo.tobytes())
print("wrote", out, DUR, "s")
