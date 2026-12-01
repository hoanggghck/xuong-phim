"""Mix for "Năm anh em": score + narration + foley by material + room tone -> out/mix.wav
Run with the library's Python, cwd anywhere: LIB=<library> python mix.py
Needs events.json (core/render/events.mjs), voices/ (core/tts/tts_zh.py), music/score.wav (music/score.py).
Silences: 31.0-31.5 everything off (ambience too) so the deploy click is the first sound back;
38.0-38.4 room tone alone before the end card. Music ducks ~8 dB under the voice; foley is not ducked.
"""
import sys, os, json
LIB = os.environ.get('LIB') or '.'
sys.path.insert(0, LIB)
import numpy as np, soundfile as sf, soxr
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, norm, brown, clack, whoosh, thump, ding, pop, add, compress, limit

D = os.path.dirname(os.path.abspath(__file__))
E = json.load(open(os.path.join(D, 'events.json'), encoding='utf-8'))
DUR = E['dur']; N = int(round(DUR * SR)); EV = E['ev']
rng = np.random.default_rng(11)
def nz(d): return rng.standard_normal(len(t_(d)))
def env_ad(d, a=.004, tau=.1):
    x = env_exp(d, tau); n = int(a * SR)
    if n: x[:n] *= np.linspace(0, 1, n)
    return x
def M(*xs): n = max(len(x) for x in xs); return sum(np.pad(x, (0, n - len(x))) for x in xs)
def sine(f, d): return np.sin(2 * np.pi * np.cumsum(np.broadcast_to(f, len(t_(d))).astype(float)) / SR)

# ---------------- foley by material
def stamp():               # medallion: damped rubber stamp on paper
    d = .3; tt = t_(d); return norm(sine(140 * (1 - .4 * tt), d) * env_exp(d, .035) + lp(nz(d), 1800) * env_exp(d, .012) * .9)
def rubber_stamp():        # Tú's stamp on the board: wood handle knock + rubber + board thud
    return norm(M(stamp(), clack(.7, 1)[:int(.12 * SR)] * .5, thump(.6, 90)[:int(.3 * SR)] * .5))
def plastic(p=1.0, d=.18):
    return norm(hp(nz(d), 1500) * env_exp(d, .003) + sine(620 * p, d) * env_exp(d, .025) * .6 + sine(1340 * p, d) * env_exp(d, .015) * .3)
def plastic_click(): return norm(M(plastic(1.3, .2), clack(1.4, 1)[:int(.1 * SR)] * .6))
def plug_click(): return norm(M(clack(1.3, 1)[:int(.12 * SR)], plastic(1.6, .12) * .6))
def beep(n): d = .22; f = [1318.5, 1568, 2093][n]; return norm(sine(f, d) * env_ad(d, .004, .07) + sine(f * 2.01, d) * env_exp(d, .03) * .2)
def pen_tick(): d = .14; return norm(M(bp(nz(d), 2500, 8000) * np.sin(np.pi * t_(d) / d), clack(2.0, .4)[:len(t_(d))] * .2))
def glint(): d = .5; return norm(sine(2637, d) * env_exp(d, .12) + sine(3951, d) * env_exp(d, .06) * .5)
def paper_swish(d=.3): return norm(bp(nz(d), 1800, 8000)) * np.sin(np.pi * t_(d) / d) ** 2
def slide(): return paper_swish(.25)
def iris(d): tt = t_(d); return norm(bp(nz(d), 1000, 6000) * np.linspace(1, .2, len(tt))) * np.sin(np.pi * tt / d)
def click_big():           # THE button: two-stage mechanical click + chime
    d = .6; x = np.zeros(len(t_(d)))
    a = norm(clack(.9, 1)[:int(.1 * SR)]); x[:len(a)] += a
    b = plastic(1.4, .12); o = int(.035 * SR); x[o:o + len(b)] += b * .8
    ch = ding(1)[:len(x)]; x[:len(ch)] += ch * .5
    return norm(x)
def pen_route(d=.45): x = bp(nz(d), 2000, 7000) * (0.5 + .5 * np.abs(np.sin(2 * np.pi * 11 * t_(d)))); return norm(x) * np.sin(np.pi * t_(d) / d)

fx = np.zeros((N, 2)); vo = np.zeros((N, 2)); amb = np.zeros((N, 2))
for e in EV:
    t, ty, gn, pan = e['t'], e['type'], e.get('gain', 1.0), e.get('pan', 0.0)
    if ty == 'stamp': add(fx, stamp(), t, .7 * gn)
    elif ty == 'rubber_stamp': add(fx, rubber_stamp(), t, .85, .25)
    elif ty == 'pop': add(fx, pop(1), t, .3 * gn, .3 - .15 * e.get('n', 2))
    elif ty == 'paper_swish': add(fx, paper_swish(.3), t, .35 * gn, .3)
    elif ty == 'slide': add(fx, slide(), t, .18, -.4)
    elif ty == 'iris': add(fx, iris(e.get('dur', .45)), t, .22)
    elif ty == 'whoosh': add(fx, whoosh(e.get('dur', .3), 1), t, .28 * gn, .2)
    elif ty == 'plastic_click': add(fx, plastic_click(), t, .7, .3)
    elif ty == 'ding': add(fx, ding(1), t, .3 * gn, .3)
    elif ty == 'plug_click': add(fx, plug_click(), t, .7, .25)
    elif ty == 'beep': add(fx, beep(e.get('n', 0)), t, .28, .2 + .2 * e.get('n', 0))
    elif ty == 'tick': add(fx, pen_tick(), t, .55, .2)
    elif ty == 'glint': add(fx, glint(), t, .12, -.1)
    elif ty == 'click_big': add(fx, click_big(), t, 1.0, .1)
    elif ty == 'zone': add(fx, pen_route(), t, .25, [-.5, -.25, 0, .25, .5][e.get('n', 0)])

# ---------------- narration
voice_env = np.zeros(N)
for e in EV:
    if e['type'] != 'vo': continue
    y, sr = sf.read(os.path.join(D, 'voices', e['id'] + '.wav'))
    if y.ndim > 1: y = y.mean(1)
    y = soxr.resample(y, sr, SR)
    y = compress(norm(y, .9), thr=.3, ratio=3.0)
    add(vo, y, e['t'], .85, 0)
    s = int(e['t'] * SR); voice_env[s:s + len(y)] = 1

# ---------------- ambience: warm room tone + a quiet mantel-clock tick on the half-note grid
room = lp(brown(DUR), 900) * .018
amb += np.stack([room, np.roll(room, 311)], 1)
tick = norm(clack(1.6, .5)[:int(.05 * SR)]) * .03
for k in range(int(DUR / 1.0)):
    if 9.0 <= k * 1.0 < 34.0: add(amb, tick, k * 1.0, 1, -.5)

# ---------------- music, ducked under the voice
score, ssr = sf.read(os.path.join(D, 'music', 'score.wav'))
if ssr != SR: score = soxr.resample(score, ssr, SR)
mus = np.zeros((N, 2)); mus[:min(N, len(score))] = score[:N]
from scipy.ndimage import uniform_filter1d
duck = 1 - (1 - 10 ** (-8 / 20)) * np.clip(uniform_filter1d(voice_env, int(.15 * SR)) * 1.4, 0, 1)
mus *= duck[:, None]

# ---------------- silences
tt = np.arange(N) / SR
def gate(a, b, fade=.03):
    g = np.ones(N); s = (tt >= a) & (tt < b); g[s] = 0
    f = (tt >= a - fade) & (tt < a); g[f] = np.cos(np.pi / 2 * (tt[f] - (a - fade)) / fade)
    return g
g1 = gate(31.0, 31.5)
amb *= g1[:, None]; mus *= g1[:, None]
fx *= g1[:, None]
mus *= gate(38.0, 38.4)[:, None]

mix = mus * .55 + vo * 1.0 + fx * .8 + amb * 1.0
mix = np.stack([limit(mix[:, 0], .9), limit(mix[:, 1], .9)], 1)
os.makedirs(os.path.join(D, 'out'), exist_ok=True)
sf.write(os.path.join(D, 'out', 'mix.wav'), mix.astype(np.float32), SR)
print('mix.wav', round(DUR, 2), 's, peak', round(float(np.abs(mix).max()), 3))
