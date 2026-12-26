// Soundtrack for the 3D teens logo (add "loop" for the in-place loop), made from scratch: nothing to licence. Every time below matches a move in scene.py.
import { writeFileSync } from 'node:fs'; import { ROOT } from '../../brand.mjs';
const LOOP = process.argv[2] === 'loop', SR = 48000, N = SR * (LOOP ? 12 : 9.5), // the loop is played twice and the second time kept, so its echoes join up
  L = new Float32Array(N), Q = new Float32Array(N), wet = new Float32Array(N), X = [-3.43, -1.72, 0, 1.72, 3.43], TAU = 2 * Math.PI;
let sd = 7; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647) * 2 - 1, hz = (m) => 440 * 2 ** ((m - 69) / 12);
const add = (t0, dur, g, x, rev, f) => { const s = Math.round(t0 * SR), n = Math.round(dur * SR), a = (Math.max(-1, Math.min(1, x / 8)) + 1) * Math.PI / 4; for (let i = 0; i < n && s + i < N; i++) { if (s + i < 0) continue; const q = i / SR, v = g * f(q, q / dur) * Math.min(1, (dur - q) * 80); L[s + i] += v * Math.cos(a) * 1.41; Q[s + i] += v * Math.sin(a) * 1.41; wet[s + i] += v * rev; } };
const sweep = (t, dur, g, x, f0, f1, shape = 1) => { let p = 0; add(t, dur, g, x, .25, (q, u) => { p += TAU * (f0 + (f1 - f0) * u ** shape) / SR; return (Math.sin(p) + .25 * Math.sin(2 * p)) * Math.sin(Math.PI * Math.min(1, u * 1.02)) ** .7; }); };
const noise = (t, dur, g, x, f, env, rev = .2) => { let lo = 0, bp = 0; add(t, dur, g, x, rev, (q, u) => { const c = 2 * Math.sin(Math.PI * Math.min(9000, f(u)) / SR); const h = rnd() - lo - .6 * bp; bp += c * h; lo += c * bp; return bp * env(u); }); };
const thud = (t, g, x, m = 1) => { add(t, .35, g, x, .12, (q) => Math.sin(TAU * (62 * m * q + 5 * (1 - Math.exp(-q * 34)))) * Math.exp(-q * 14)); noise(t, .06, g * .5, x, () => 900 * m, (u) => (1 - u) ** 3); };
const bar = (t, m, g, x = 0, d = 7, rev = .35) => add(t, 1.1, g, x, rev, (q) => (Math.sin(TAU * hz(m) * q) + .35 * Math.sin(TAU * hz(m) * 3.93 * q) * Math.exp(-q * 22) + .12 * Math.sin(TAU * hz(m) * 9.2 * q) * Math.exp(-q * 45)) * Math.exp(-q * d) * Math.min(1, q * 900)); // marimba
const bass = (t, m, g = .5, dur = .34) => add(t, dur, g, 0, .06, (q) => { const w = TAU * hz(m) * q; return (Math.sin(w) + .45 * Math.sin(2 * w) * Math.exp(-q * 7) + .2 * Math.sin(3 * w) * Math.exp(-q * 14)) * Math.exp(-q * 4) * Math.min(1, q * 250); });
const snap = (t, g = .3, x = 2) => { noise(t, .09, g * 2, x, () => 2300, (u) => Math.exp(-u * 9), .5); };
const hop = (a, b, x0, x1, k = 1, v = 1) => { sweep(a, .2, .13 * v, x0, 190 * k, 520 * k, .6); thud(b, .42 * v, x1, 1.25 * k); bar(b, 48 + 12 * k, .16 * v, x1, 14); };
const squeak = (t, x, up, g = .055) => sweep(t, .15, g, x, up ? 520 : 760, up ? 860 : 480);
if (!LOOP) {
// t arrives, looks round, sees what's coming
const flip = (a, b, x0, x1, n, g = .2) => noise(a, b - a, g, (x0 + x1) / 2, (u) => 600 + 1700 * Math.sin(Math.PI * u), (u) => Math.sin(Math.PI * u) * (.35 + .65 * Math.sin(Math.PI * n * u) ** 2)); // whoosh once per half turn
flip(.10, .62, -7, -2.7, 2); thud(.62, .5, -2.7, 1.3); bar(.62, 67, .16, -2.7); sweep(.70, .24, .13, -2.4, 210, 640, .6); flip(.70, 1.42, -2.7, 0, 4, .26); [71, 74, 79].forEach((m, i) => bar(.84 + i * .16, m, .08, -1.8 + i * .7, 12)); thud(1.42, .75, 0, 1.05); [62, 67, 71].forEach((m) => bar(1.42, m, .13, 0, 6)); // stuck it
squeak(1.78, -.3, 0); squeak(2.06, .3, 1); hop(2.42, 2.60, 0, 0, 1.4, .55); flip(2.78, 3.24, 0, -3.4, 2, .22); hop(2.78, 3.24, 0, X[0], .95, 1.1);
// e rolls in and bumps
noise(2.35, 1.0, .5, 3, (u) => 160 + 260 * u, (u) => u ** .8 * (.7 + .3 * Math.sin(u * 60))); thud(3.33, .5, -2.4, 1.6); bar(3.33, 62, .3, -2.4, 12); noise(3.36, .62, .16, -1.4, () => 220, (u) => Math.sin(Math.PI * u) * (.7 + .3 * Math.sin(u * 30))); bar(3.99, 74, .1, -2, 14);
// the second e falls in
sweep(3.52, .62, .11, 0, 1500, 420, .8); thud(4.15, 1.05, 0, .72); thud(4.15, .5, 0, 1.5); noise(4.15, .3, .4, 0, (u) => 700 - 450 * u, (u) => (1 - u) ** 2); for (const [i, x] of [[0, X[0]], [1, X[1]]]) { sweep(4.19, .15, .07, x, 300, 640); thud(4.46, .25, x, 1.5); } bar(4.60, 79, .12, .3, 14);
// the headphones beat
const B = .36, g0 = 4.75; [43, 47, 50, 52, 53, 52, 50, 47].forEach((m, i) => { const t = g0 + i * B; if (t < 7.2) { bass(t, m, .46); if (i % 2) snap(t, .26); else bar(t, m + 24, .07, 1); noise(t + B * .66, .04, .1, -2, () => 7000, (u) => 1 - u, .1); } });
// robot car: motor follows its speed, brake chirp, n flips off
{ let p = 0; add(4.25, .82, .1, 5, .15, (q, u) => { p += TAU * (95 + 130 * (1 - u)) / SR; return (Math.sign(Math.sin(p)) * .35 + Math.sin(p * 2)) * Math.min(1, u * 6) * (1 - u * .6); }); } sweep(4.93, .13, .06, 4, 1700, 1250);
sweep(5.12, .3, .13, 3.2, 230, 760, .6); noise(5.12, .46, .22, 2.5, (u) => 700 + 1500 * Math.sin(Math.PI * u), (u) => Math.sin(Math.PI * u) ** 2 * (.6 + .4 * Math.sin(u * 26))); thud(5.60, .5, X[3], 1.2); bar(5.60, 69, .22, X[3], 12);
bar(5.36, 86, .05, 3, 16); bar(5.46, 90, .05, 3, 16); { let p = 0; add(5.72, .7, .085, 6, .15, (q, u) => { p += TAU * (90 + 210 * u) / SR; return (Math.sign(Math.sin(p)) * .35 + Math.sin(p * 2)) * Math.min(1, u * 8) * (1 - u) ** .6; }); }
// s spins in late, and the row clacks like dominoes
{ let p = 0; add(5.95, 1.2, .3, 5, .2, (q, u) => { p += TAU * 4.6 * 1.7 * (1 - u) ** .7 / 1.2 / SR * 2; const w = .5 + .5 * Math.sin(p); return rnd() * .12 * w * (1 - u) + Math.sin(TAU * (330 + 190 * (1 - u)) * q) * .22 * w * (1 - u); }); }
[0, 1, 2, 3].forEach((i) => { thud(6.80 + i * .07, .32 - i * .04, X[3 - i] + .8, 2.1); bar(6.80 + i * .07, 76 - i * 3, .15, X[3 - i], 18); });
// breath in, jump, the word pops out letter by letter, land, final chord
noise(7.1, .28, .14, 0, (u) => 500 + 900 * u, (u) => u ** 2); X.forEach((x, i) => { sweep(7.36 + i * .035, .22, .065, x, 210 + i * 25, 640 + i * 50, .6); thud(7.80 + i * .035, .42, x, 1 + i * .08); });
[67, 69, 71, 72, 74, 76, 78, 79, 81, 83].forEach((m, i) => bar(7.56 + i * .032, m, .17, -4 + i * .9, 8)); sweep(7.5, .5, .035, 1, 700, 2300);
[43, 31].forEach((m) => bass(7.94, m, .55, 1.5)); [55, 59, 62, 67, 71, 74, 79].forEach((m, i) => { bar(7.94 + i * .008, m, .17, (i - 3) * 1.4, 2.6, .5); }); snap(7.94, .3, 0);
squeak(8.24, X[0], 1, .05); bar(8.42, 86, .15, X[0], 9); bar(8.55, 91, .14, X[4], 7);
} else for (const o of [0, 6]) {
  const whoosh = (a, b, x, n, g) => noise(o + a, b - a, g, x, (u) => 600 + 1700 * Math.sin(Math.PI * u), (u) => Math.sin(Math.PI * u) * (.35 + .65 * Math.sin(Math.PI * n * u) ** 2));
  [43, 47, 50, 47, 48, 52, 55, 52, 50, 54, 57, 54].forEach((m, i) => { bass(o + i * .5, m, .5, .45); if (i % 2) snap(o + i * .5, .28); noise(o + i * .5 + .25, .04, .1, -2, () => 7000, (u) => 1 - u, .1); });
  [[0, 74], [.75, 71], [1, 74], [1.5, 79], [2, 76], [2.75, 72], [3, 76], [3.5, 79], [4, 78], [4.5, 74], [4.75, 78], [5, 81]].forEach(([t, m]) => { bar(o + t, m, .13, 1.5, 8); bar(o + t, m - 12, .06, -1.5, 8); });
  for (const [a, b, x] of [[.60, 1.16, X[0]], [3.10, 3.66, X[3]]]) { sweep(o + a, .22, .12, x, 220, 660, .6); whoosh(a, b, x, 2, .24); thud(o + b, .5, x, 1.2); }
  noise(o + 1.5, .95, .16, X[1], (u) => 300 + 900 * Math.sin(Math.PI * u), (u) => Math.sin(Math.PI * u) * (.5 + .5 * Math.sin(u * 40))); thud(o + 2.45, .28, X[1], 1.8);
  sweep(o + 3.95, .95, .07, X[4], 900, 380); whoosh(3.95, 4.9, X[4], 6, .16); X.forEach((x, i) => { sweep(o + 5.16 + i * .05, .2, .05, x, 220 + i * 25, 620 + i * 45, .6); thud(o + 5.52 + i * .05, .34, x, 1.1 + i * .08); });
  [67, 69, 71, 74, 76, 79, 81, 83, 86, 88].forEach((m, i) => bar(o + 5.22 + i * .045, m, .12, -4 + i * .9, 9));
}
// small room, then level
const rev = (off) => { const out = new Float32Array(N); for (const [d, fb] of [[1557, .76], [1617, .75], [1491, .77], [1422, .78]]) { const D = d + off, b = new Float32Array(D); let k = 0, lp = 0; for (let i = 0; i < N; i++) { const y = b[k]; lp += (y - lp) * .45; b[k] = wet[i] + lp * fb; out[i] += y * .16; k = (k + 1) % D; } } return out; };
const a = rev(0), b = rev(37); let pk = 0; for (let i = 0; i < N; i++) { const f = LOOP ? 1 : Math.min(1, (N - i) / (SR * .25)); L[i] = Math.tanh((L[i] + a[i]) * .85) * f; Q[i] = Math.tanh((Q[i] + b[i]) * .85) * f; pk = Math.max(pk, Math.abs(L[i]), Math.abs(Q[i])); }
const S0 = LOOP ? N / 2 : 0, M = N - S0;
const o = Buffer.alloc(44 + M * 4); o.write('RIFF', 0); o.writeUInt32LE(36 + M * 4, 4); o.write('WAVEfmt ', 8); o.writeUInt32LE(16, 16); o.writeUInt16LE(1, 20); o.writeUInt16LE(2, 22); o.writeUInt32LE(SR, 24); o.writeUInt32LE(SR * 4, 28); o.writeUInt16LE(4, 32); o.writeUInt16LE(16, 34); o.write('data', 36); o.writeUInt32LE(M * 4, 40);
for (let i = 0; i < M; i++) { o.writeInt16LE(Math.round(L[S0 + i] / pk * (LOOP ? .64 : .84) * 32767), 44 + i * 4); o.writeInt16LE(Math.round(Q[S0 + i] / pk * (LOOP ? .64 : .84) * 32767), 46 + i * 4); }
writeFileSync(`${ROOT}out/logo3d/${LOOP ? 'sound-loop' : 'sound'}.wav`, o); console.log('sound written');
