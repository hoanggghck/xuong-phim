"""Score for "Năm anh em": an original West-Coast cool-jazz combo.
Vibraphone (one chord per step), flute (theme), jazz pizzicato bass (walking), brushes, ride, celesta colour.
120 BPM, 4/4, 44.0 s = 22 bars. C major; the payoff moves up a whole step to D.
Run: <LIB>/.venv/Scripts/python music/score.py  (cwd = the library root, LIB on sys.path)
Writes music/score.wav, music/stems/*.wav and music/hits.json.
"""
import sys, os, json
LIB = os.environ.get('LIB') or '.'
sys.path.insert(0, LIB)
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from core.audio import sampler as S
from core.audio.sfx import SR, add

OUT = os.path.dirname(os.path.abspath(__file__))
S.seed(5)
rng = np.random.default_rng(5)
B = 0.5; BAR = 4 * B; DUR = 44.0; N = int(round(DUR * SR)); SW = 0.6

def T(bar, beat=0.0, swing=SW):
    whole = np.floor(beat + 1e-9); frac = beat - whole
    if abs(frac - .5) < 1e-6: frac = swing
    return (bar - 1) * BAR + (whole + frac) * B
def M(p): return S.midi(p) if isinstance(p, str) else p
def jit(ms=5): return float(rng.uniform(-ms, ms)) / 1000
stems = {k: np.zeros((N, 2), np.float32) for k in ('drums', 'bass', 'vib', 'lead')}
hits = []
def hit(t, label): hits.append(dict(t=round(float(t), 4), label=label))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)

# ---------------------------------------------------------------- instruments
def motor(x, rate=5.0, depth=.3, t0=0.0):
    t = np.arange(len(x)) / SR + t0
    return x * (1 - depth * (.5 + .5 * np.sin(2 * np.pi * rate * t))).astype(np.float32)
def vib(t, ps, dur, vel=.5, pan=-.25, hard=False, trem=0.0, gain=1.0):
    for i, p in enumerate(ps if isinstance(ps, (list, tuple)) else [ps]):
        x = S.note('vibraphone_hard' if hard else 'vibraphone', M(p), dur, vel=vel)
        if trem: x = motor(x, depth=trem, t0=i * .013)
        add(stems['vib'], x, t, gain, pan + (i - 1.5) * .08)
def vib_run(t0, ps, step, v0=.35, v1=.6, pan=-.2, ring=1.2):
    for i, p in enumerate(ps):
        add(stems['vib'], S.note('vibraphone_hard', M(p), ring, vel=v0 + (v1 - v0) * i / max(1, len(ps) - 1)), t0 + i * step, 1, pan + .5 * i / len(ps) - .25)
def flute(t, p, beats, vel=.5, stac=False, pan=.2):
    x = S.note('flute_stac', M(p), .2, vel=vel) if stac and M(p) >= 69 else S.note('flute', M(p), max(.12, beats * B * .92), vel=vel, release=.09)
    add(stems['lead'], x, t - .02, 1, pan)
def celesta(t, p, vel=.5, pan=.4):
    g = S.note('glockenspiel', M(p), 2.0, vel=min(.5, vel * .7))
    f = S.hz(M(p)); d = 1.6; tt = np.arange(int(d * SR)) / SR
    s = np.sin(2 * np.pi * f * tt) * np.exp(-tt / .55) + .35 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt / .18)
    s *= np.minimum(1, tt / .002)
    x = np.zeros(max(len(g), len(s)), np.float32); x[:len(g)] += g * .6; x[:len(s)] += (s * .22 * vel).astype(np.float32)
    add(stems['lead'], x, t, 1, pan)
def bass(t, p, beats=.9, vel=.6):
    add(stems['bass'], S.note('jazz_bass', M(p), max(.1, beats * B), vel=vel, release=.08), t - .015, 1, 0)
def dk(t, var, vel, dur=None, pan=.3, gain=1.0): add(stems['drums'], S.hit('drum_kit', var, vel, dur), t, gain, pan)
def brush_tap(t, v=.5, pan=-.1):
    d = .16; tt = np.arange(int(d * SR)) / SR; n = rng.standard_normal(len(tt))
    x = bp(n, 1500, 9000) * np.exp(-tt / .045) + .5 * bp(n, 300, 1200) * np.exp(-tt / .02) + .25 * np.sin(2 * np.pi * 190 * tt) * np.exp(-tt / .03)
    add(stems['drums'], (x / 3.2 * v).astype(np.float32), t, 1, pan)
def brush_sweep(t, d, v=.3, pan=-.15):
    tt = np.arange(int(d * SR)) / SR; n = rng.standard_normal(len(tt))
    x = bp(n, 1800, 7500) + .35 * bp(n, 500, 1800)
    add(stems['drums'], (x * np.sin(np.pi * tt / d) ** 1.5 / 4 * v).astype(np.float32), t, 1, pan)
def brushes(t0, t1, v=.3, half=False):
    """swirl per two beats + taps on 2 and 4 (absolute beats); half = taps only on 3"""
    b = int(round(t0 / B))
    while b * B < t1 - 1e-6:
        t = b * B
        if b % 2 == 0: brush_sweep(t + jit(4), 2 * B * 1.05, v * .8)
        if (not half and b % 2 == 1) or (half and b % 4 == 2):
            brush_tap(t + jit(4), v * 1.25); add(stems['drums'], S.hit('hihat', 'pedal', .35 * v / .3, .3), t + .004, .45, .45)
        b += 1
def ride(t0, t1, vel=.3):
    b = t0
    while b < t1 - 1e-6:
        beat = int(round(b / B)) % 4
        dk(b + jit(4), 'ride_right', vel * (1 if beat in (1, 3) else .7), dur=1.2, pan=.35, gain=.5)
        if beat in (1, 3): dk(b + SW * B + jit(4), 'ride_right', vel * .6, dur=1.0, pan=.35, gain=.45)
        b += B

V = {  # vibraphone voicings
    'C69': ['E3', 'A3', 'D4', 'G4'], 'Cmaj7': ['E3', 'G3', 'B3', 'D4'], 'Am9': ['G3', 'C4', 'E4', 'B4'], 'Dm9': ['F3', 'A3', 'C4', 'E4'],
    'G13': ['F3', 'B3', 'E4'], 'Fmaj7': ['E3', 'A3', 'C4', 'F4'], 'G7sus': ['F3', 'A3', 'C4', 'D4'], 'Em7': ['G3', 'B3', 'D4'],
    'A7': ['G3', 'C#4', 'E4'], 'D69': ['F#3', 'B3', 'E4', 'A4'], 'Dmaj7': ['F#3', 'A3', 'C#4', 'E4'], 'Bm9': ['A3', 'D4', 'F#4', 'C#5'],
    'Em9': ['G3', 'B3', 'D4', 'F#4'], 'A13': ['G3', 'C#4', 'F#4'], 'Gmaj7': ['F#3', 'B3', 'D4', 'G4'],
}
ROOT = {'C69': 'C2', 'Cmaj7': 'C2', 'Am9': 'A1', 'Dm9': 'D2', 'G13': 'G1', 'Fmaj7': 'F1', 'G7sus': 'G1', 'Em7': 'E2', 'A7': 'A1',
        'D69': 'D2', 'Dmaj7': 'D2', 'Bm9': 'B1', 'Em9': 'E2', 'A13': 'A1', 'Gmaj7': 'G1'}
FIFTH = {k: M(v) + 7 for k, v in ROOT.items()}
THIRD = {'C69': 4, 'Cmaj7': 4, 'Am9': 3, 'Dm9': 3, 'G13': 4, 'Fmaj7': 4, 'G7sus': 5, 'Em7': 3, 'A7': 4, 'D69': 4, 'Dmaj7': 4, 'Bm9': 3, 'Em9': 3, 'A13': 4, 'Gmaj7': 4}
def walk(t0, t1, chords, vel=.55):
    """walking quarter notes; chords = [(t, name)], the last beat before a change approaches the next root by a semitone"""
    b = t0
    while b < t1 - 1e-6:
        cur = [c for c in chords if c[0] <= b + 1e-6][-1]; nxt = [c for c in chords if c[0] > b + 1e-6]
        k = int(round((b - cur[0]) / B)); r = M(ROOT[cur[1]])
        if nxt and abs(nxt[0][0] - (b + B)) < 1e-6: p = M(ROOT[nxt[0][1]]) + (1 if k % 2 else -1)
        else: p = [r, r + THIRD[cur[1]], FIFTH[cur[1]], r + 12 if r < M('E2') else r + THIRD[cur[1]] + 12][k % 4]
        bass(b + jit(4), p, .88, .62 if k == 0 else vel)
        b += B

# ================================================================ HOOK 0-4: the card pops, LIVE stamp at 1.5
t = 0.1; hit(t, 'hook: vib C6/9 + celesta')
vib(t, V['C69'] + ['E5'], 3 * B, .62, hard=True, trem=.3); celesta(t, 'G6', .6)
flute(T(1, 2.5), 'G5', .5, .45); flute(T(1, 3), 'A5', .5, .45, stac=True)
hit(1.5, 'stamp LIVE (rim knock)'); add(stems['drums'], S.hit('woodblock', 'b', .55), 1.5, .8, -.35)
vib(T(2, 0), V['Fmaj7'], 1.6 * B, .3); vib(T(2, 2), V['G7sus'], 1.6 * B, .3)
walk(T(2, 0), T(3, 0), [(T(2, 0), 'Fmaj7'), (T(2, 2), 'G7sus')], .5)
brushes(T(2, 0), T(3, 0), .22)
vib_run(T(2, 3), ['C5', 'D5', 'E5', 'G5', 'A5', 'C6'], B / 6, .3, .55, ring=1.0)   # L-cut tail into the title wipe

# ================================================================ TITLE 4-9: the combo, the theme; five pops on beats
t = T(3, 0); hit(t, 'title: full combo')
dk(t, 'crash_right', .45, dur=2.4, gain=.5); dk(t, 'kick_drum_left', .4, pan=0, gain=.5)
THEME = [(3, .5, 'E5', .5, 0), (3, 1.0, 'G5', .5, 1), (3, 1.5, 'A5', 1.0, 0), (3, 2.5, 'G5', .5, 0), (3, 3.0, 'E5', .5, 1), (3, 3.5, 'D5', .5, 0),
         (4, 0.0, 'C5', 1.5, 0), (4, 1.5, 'D5', .5, 0), (4, 2.0, 'E5', .5, 1), (4, 2.5, 'G5', 1.5, 0),
         (5, 0.0, 'A5', 1.0, 0), (5, 1.0, 'G5', .5, 1), (5, 1.5, 'E5', .5, 0)]
for bar, bt, p, ln, st in THEME: flute(T(bar, bt) + jit(4), p, ln, .4, stac=bool(st))   # under the title line: kept soft
TCH = [(T(3, 0), 'Cmaj7'), (T(3, 2), 'Am9'), (T(4, 0), 'Dm9'), (T(4, 2), 'G13'), (T(5, 0), 'Em7'), (T(5, 1), 'A7')]
for tt, ch in TCH: vib(tt + jit(3), V[ch], 1.4 * B, .3)
walk(T(3, 0), 9.0, TCH + [(9.0, 'Cmaj7')])
brushes(T(3, 0), 9.0, .28); ride(T(3, 0), 9.0, .2)
for i, p in enumerate(['C6', 'D6', 'E6', 'G6', 'A6']): celesta(5.0 + i * B, p, .35)   # the five portraits pop

# ================================================================ STEPS 9-34: one vibraphone chord per step
STEP_CH = ['Cmaj7', 'Am9', 'Dm9', 'G13', 'Fmaj7']
ANSWER = [['E5', 'G5', 'B5'], ['C5', 'E5', 'G5'], ['F5', 'A5', 'C6'], ['B4', 'D5', 'F5'], ['A5', 'C6', 'E6']]
for i, ch in enumerate(STEP_CH):
    t0 = 9.0 + 5 * i; hit(t0, f'STEP {i + 1} chord {ch}')
    vib(t0, V[ch] + [V[ch][1]], 3.5 * B, .6, trem=.28)
    hit(t0 + 2.0 if i < 4 else t0 + 2.5, f'step {i + 1} action')
    if i < 4:
        walk(t0, t0 + 5.0, [(t0, ch), (t0 + 2.5, ch), (t0 + 5.0, STEP_CH[i + 1])], .5)
        vib(t0 + 2.0, V[ch], 1.2 * B, .32)          # the action lands on a chord stab
        for k, p in enumerate(ANSWER[i]): flute(t0 + 3.5 + k * B + jit(3), p, .5 if k < 2 else 1.0, .42, stac=k == 1)
        brushes(t0, t0 + 5.0, .26, half=(i == 3))  # step four: the half-time breath
        if i != 3: ride(t0 + 2.0, t0 + 5.0, .16)
    else:
        # deploy: walk, build, cut everything at 31.0, the click at 31.5 then the band on G7sus -> resolve at the payoff
        walk(t0, 31.0, [(t0, 'Fmaj7'), (t0 + 1.0, 'G7sus')], .55)
        brushes(t0, 31.0, .3); ride(t0, 31.0, .22)
        for k in range(4): add(stems['drums'], S.hit('snare2', 'taps', .18 + .06 * k, .4), 30.0 + k * .25, .5, -.1)
        t = 31.5; hit(t, 'DEPLOY click: full band G7sus, crash')
        vib(t, V['G7sus'] + ['G4'], 2 * B, .75, hard=True, trem=.3); bass(t, 'G1', 1.5, .85)
        dk(t, 'crash_right', .7, dur=3.0, gain=.65); dk(t, 'kick_drum_left', .6, pan=0, gain=.65)
        vib_run(t + .5, ['G4', 'A4', 'C5', 'D5', 'F5', 'G5', 'A5', 'C6'], B / 4, .35, .6, ring=1.0)
        walk(32.5, 34.0, [(32.5, 'G7sus')], .55); brushes(32.0, 34.0, .3); ride(32.0, 34.0, .3)
        vib(T(17, 0), V['G7sus'], 1.2 * B, .3); vib(T(17, 2), V['A7'], 1.2 * B, .32)

# ================================================================ PAYOFF 34-38: up a whole step; the five chords return, one per station
t = 34.0; hit(t, 'PAYOFF D6/9 (up a step), double feel')
vib(t, V['D69'], 1.0 * B, .55, hard=True); bass(t, 'D2', .9, .8); dk(t, 'kick_drum_left', .45, pan=0, gain=.55)
for i, ch in enumerate(['Dmaj7', 'Bm9', 'Em9', 'A13', 'D69']):
    tt = 34.5 + i * B; hit(tt, f'station {i + 1} {ch}')
    vib_run(tt, V[ch] + [V[ch][1]], B / 6, .35, .55, ring=1.0)
    celesta(tt, ['F#6', 'D6', 'E6', 'C#6', 'A6'][i], .45)
walk(34.0, 38.0, [(34.0, 'Dmaj7'), (35.0, 'Bm9'), (36.0, 'Em9'), (37.0, 'A13')], .55)
ride(34.0, 37.5, .3); brushes(34.0, 37.5, .3)
for bar_bt in (35.0, 36.0, 37.0): dk(bar_bt + .5, 'snare_2', .3, pan=.05, gain=.4)

# ================================================================ END 38-44: room tone first, the stamp, then the closing phrase
t = 38.4; hit(t, 'end: title stamp, flute closing phrase in D')
CLOSE = [(38.5, 'A4', .5, 0), (39.0, 'D5', .5, 0), (39.5, 'F#5', 1.0, 0), (40.5, 'E5', .5, 1), (41.0, 'D5', .5, 0), (41.5, 'B4', .5, 0), (42.0, 'D5', 3.5, 0)]
for tt, p, ln, st in CLOSE: flute(tt + jit(3), p, ln, .5, stac=bool(st))
for tt, ch in [(38.5, 'Gmaj7'), (39.5, 'A13'), (40.5, 'Bm9'), (41.0, 'Em9'), (41.5, 'A13')]: vib(tt, V[ch], 1.4 * B, .3)
walk(38.5, 42.0, [(38.5, 'Gmaj7'), (39.5, 'A13'), (40.5, 'Bm9'), (41.0, 'Em9'), (41.5, 'A13'), (42.0, 'D69')], .5)
brushes(38.5, 42.0, .26); ride(39.5, 42.0, .2)
t = 42.0; hit(t, 'final chord D6/9 (vib tremolo) + gliss')
vib(t, V['D69'], 4 * B, .6, trem=.4); bass(t, 'D2', 3.5, .7)
add(stems['drums'], S.hit('sus_cymbal', 'hit', .35), t, .5, .3)
vib_run(42.9, ['A5', 'B5', 'D6', 'E6', 'F#6', 'A6'], .05, .4, .25, ring=1.4)
celesta(43.0, 'D6', .55)

# ---------------------------------------------------------------- room, silences, bus
ROOM = dict(drums=(.3, .1), bass=(.22, .06), vib=(.45, .2), lead=(.4, .18))
GAIN = dict(drums=.9, bass=1.05, vib=.95, lead=.9)
for k in stems: stems[k] = S.room(stems[k] * GAIN[k], size=ROOM[k][0], mix=ROOM[k][1]).astype(np.float32)
tt = np.arange(N) / SR; mask = np.ones(N)
def cos_fade(a, b):
    s = (tt >= a) & (tt < b); mask[s] *= .5 + .5 * np.cos(np.pi * (tt[s] - a) / (b - a))
cos_fade(30.92, 31.0); mask[(tt >= 31.0) & (tt < 31.5)] = 0      # silence before the deploy click
cos_fade(37.85, 38.0); mask[(tt >= 38.0) & (tt < 38.4)] = 0      # room tone alone before the end card
cos_fade(43.4, 44.0)
for k in stems: stems[k] *= mask[:, None].astype(np.float32)
mix = sum(stems.values())
pk = np.abs(mix).max(); g = min(1.0, .89 / max(pk, 1e-9))
os.makedirs(os.path.join(OUT, 'stems'), exist_ok=True)
for k in stems: sf.write(os.path.join(OUT, 'stems', k + '.wav'), stems[k] * g, SR)
sf.write(os.path.join(OUT, 'score.wav'), mix * g, SR)
hits.sort(key=lambda h: h['t'])
json.dump(hits, open(os.path.join(OUT, 'hits.json'), 'w'), indent=1)
print('score.wav', DUR, 's; peak gain', round(g, 3), '; hits', len(hits))
