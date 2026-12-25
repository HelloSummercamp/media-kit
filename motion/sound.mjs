// Writes the intro's soundtrack from scratch: no samples, nothing to licence. Same clock as intro.mjs (120 bpm).
import { writeFileSync, mkdirSync } from 'node:fs';
import { ROOT } from '../brand.mjs';
const SR = 48000, N = SR * 8, L = new Float32Array(N), Rr = new Float32Array(N), wet = new Float32Array(N);
let sd = 9; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647) * 2 - 1;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const add = (t0, dur, gain, pan, rev, f) => { const s = Math.round(t0 * SR), n = Math.round(dur * SR), gl = gain * Math.min(1, 1 - pan), gr = gain * Math.min(1, 1 + pan); for (let i = 0; i < n && s + i < N; i++) { if (s + i < 0) continue; const v = f(i / SR, i); L[s + i] += v * gl; Rr[s + i] += v * gr; wet[s + i] += v * gain * rev; } };
// Plucked string (ukulele and bass)
const pluck = (t, m, g, pan = 0, dur = 0.9, damp = 0.996, bright = 0.5) => { const P = Math.round(SR / hz(m)), b = Float32Array.from({ length: P }, rnd); for (let k = 0; k < 2; k++) for (let i = 1; i < P; i++) b[i] = b[i] * bright + b[i - 1] * (1 - bright); let j = 0; add(t, dur, g, pan, 0.2, (q) => { const v = b[j], n = (j + 1) % P; b[j] = (b[j] + b[n]) * 0.5 * damp; j = n; return v * Math.min(1, (dur - q) * 20); }); };
const strum = (t, ch, g, up) => (up ? [...ch].reverse() : ch).forEach((m, i) => pluck(t + i * 0.011, m, g, -0.25, 0.7));
const kick = (t, g = 0.9) => add(t, 0.3, g, 0, 0.03, (q) => Math.sin(2 * Math.PI * (48 * q + 22 * (1 - Math.exp(-q * 32)) / 4)) * Math.exp(-q * 13));
const clap = (t, g = 0.4) => { let lp = 0; add(t, 0.22, g, 0.1, 0.35, (q) => { const n = rnd(); lp += (n - lp) * 0.35; const e = q < 0.03 ? Math.abs(Math.sin(q * 330)) : Math.exp(-(q - 0.03) * 26); return (n - lp) * e; }); };
const shake = (t, g) => { let lp = 0; add(t, 0.07, g, 0.35, 0.05, (q) => { const n = rnd(); lp += (n - lp) * 0.6; return (n - lp) * Math.exp(-q * 60); }); };
const bell = (t, m, g, pan = 0.2, d = 5) => add(t, 1.3, g, pan, 0.4, (q) => (Math.sin(2 * Math.PI * hz(m) * q) + 0.35 * Math.sin(2 * Math.PI * hz(m) * 3.01 * q) * Math.exp(-q * 14) + 0.2 * Math.sin(2 * Math.PI * hz(m) * 5.4 * q) * Math.exp(-q * 30)) * Math.exp(-q * d));
const sweep = (t, d, a, b, g, pan = 0, curve = 1, vib = 0) => { let ph = 0; add(t, d, g, pan, 0.2, (q) => { const k = (q / d) ** curve; ph += (2 * Math.PI * (a * (b / a) ** k * (1 + vib * Math.sin(q * 40)))) / SR; return Math.sin(ph) * Math.min(1, q * 90) * Math.min(1, (d - q) * 40); }); };
const noise = (t, d, g, f0, f1, decay, pan = 0, rev = 0.3, attack = 0.004) => { let lo = 0, bd = 0; add(t, d, g, pan, rev, (q) => { const f = 2 * Math.sin((Math.PI * Math.min(9000, f0 * (f1 / f0) ** (q / d))) / SR), n = rnd(); lo += f * bd; const hi = n - lo - 0.7 * bd; bd += f * hi; return bd * Math.min(1, q / attack) * Math.exp(-q * decay) * Math.min(1, (d - q) * 30); }); };
const boing = (t, m, g, pan) => { sweep(t, 0.16, hz(m) * 0.6, hz(m) * 1.5, g, pan, 0.5); noise(t, 0.05, g * 0.8, 2500, 1200, 50, pan); };
const cymbal = (t, g, d = 3) => noise(t, 1.8, g, 8500, 6500, d, 0, 0.5);

// 0.0 balloon falls, 0.5 splash
sweep(0.02, 0.44, 1700, 520, 0.16, 0, 1.4, 0.01);
noise(0.5, 0.75, 1.5, 3800, 350, 5, 0, 0.6); noise(0.5, 0.3, 1.1, 700, 180, 9); kick(0.5, 1); for (let i = 0; i < 9; i++) sweep(0.58 + i * 0.055, 0.05, 500 + 700 * Math.abs(rnd()), 1500 + 900 * Math.abs(rnd()), 0.08, rnd() * 0.6, 0.7);
// 1.0 hills and sun rise
sweep(0.95, 0.65, 220, 1320, 0.07, -0.2, 1); noise(0.95, 0.8, 0.35, 400, 3200, 2, 0, 0.4, 0.3);
// 1.6 bus: two-note toot, moving left to right
for (const [t, pan] of [[1.72, -0.5], [1.94, 0]]) for (const m of [65, 69]) { let p = 0; add(t, 0.13, 0.055, pan, 0.2, (q) => { p += hz(m) / SR; return ((p % 1) * 2 - 1 + Math.sin(p * 6.283)) * Math.min(1, q * 80) * Math.min(1, (0.13 - q) * 60); }); }
// Band: C  C | F  G | C  F | G  C
const C = [60, 64, 67, 72], F = [60, 65, 69, 72], G = [59, 62, 67, 71], prog = [[1, C, 36], [2, F, 41], [3, G, 43], [4, G, 43], [4.5, C, 36], [5, F, 41], [6, C, 36], [6.5, G, 43], [7, G, 43]];
const chordAt = (t) => prog.filter(([a]) => a <= t + 0.001).pop();
for (let b = 1; b < 7.5; b += 0.5) { const [, ch, bass] = chordAt(b); if (b >= 4.25 && b < 4.5) continue; strum(b, ch, 0.13); strum(b + 0.25, chordAt(b + 0.25)[1], 0.08, true); if (b % 1 === 0.5) strum(b + 0.375, ch, 0.05); pluck(b, bass, 0.5, 0, 0.45, 0.995, 0.25); }
for (let b = 1; b < 7.4; b += 0.5) { if (b === 4) continue; if (b % 1 === 0) kick(b, 0.75); else clap(b, 0.42); if (b >= 4.5) kick(b + (b % 1 ? 0 : 0.25), 0.3); }
for (let b = 1; b < 7.4; b += 0.125) shake(b, b % 0.25 ? 0.10 : 0.17);
// 2.0 kids: six boings climbing the scale
[67, 69, 71, 72, 74, 76].forEach((m, i) => boing(2 + i * 0.25, m, 0.17, [-0.6, -0.4, -0.2, 0.6, 0.4, 0.2][i]));
// 3.7 "summer": six letters, six bells, each with a thump
[72, 74, 76, 77, 79, 81].forEach((m, i) => { const t = 3.7 + i * 0.125; if (t < 4.45) { bell(t, m, 0.2, -0.4 + i * 0.16, 7); bell(t, m - 12, 0.12, 0, 9); noise(t, 0.06, 0.35, 900, 300, 40); } });
noise(4.05, 0.45, 0.6, 500, 6500, 0, 0, 0.3, 0.42);
// 4.5 "camp" slam
kick(4.5, 1.25); noise(4.5, 0.5, 1.0, 1500, 150, 9); cymbal(4.5, 0.5); clap(4.5, 0.6); [48, 60, 64, 67, 72, 76, 84].forEach((m) => { pluck(4.5, m, 0.2, rnd() * 0.4, 1.4); bell(4.5, m + 12, 0.045, rnd() * 0.5, 4); }); noise(4.5, 0.35, 0.5, 5000, 900, 8, -0.6); noise(4.52, 0.35, 0.5, 5000, 900, 8, 0.6);
// Tune over the top
[[5, 84], [5.25, 81], [5.5, 79], [5.625, 81], [5.75, 84], [6, 88], [6.25, 86], [6.5, 83], [6.75, 86], [7, 88], [7.125, 89], [7.25, 91]].forEach(([t, m]) => { bell(t, m, 0.15, 0.25, 5); pluck(t, m - 12, 0.12, 0.2, 0.4); });
// 6.0 "year 2" stamp
kick(6, 1.1); noise(6, 0.2, 0.8, 1100, 250, 16); clap(6, 0.4); boing(6.02, 79, 0.12, 0);
// 7.5 final chord
kick(7.5, 1.2); cymbal(7.5, 0.4, 4.5); clap(7.5, 0.55); [36, 48, 60, 64, 67, 72, 76, 79, 84].forEach((m, i) => pluck(7.5 + i * 0.006, m, 0.24, rnd() * 0.4, 0.5, 0.997)); [84, 88, 91, 96].forEach((m) => bell(7.5, m, 0.1, rnd() * 0.4, 5));

// Room: a few feedback delays on the send
for (const [ms, g, side] of [[29.7, 0.72, 0], [37.1, 0.70, 1], [41.1, 0.69, 0], [43.7, 0.68, 1]]) { const d = Math.round(ms * SR / 1000), b = new Float32Array(d); let lp = 0; for (let i = 0; i < N; i++) { const o = b[i % d]; lp += (o - lp) * 0.45; b[i % d] = wet[i] * 0.28 + lp * g; (side ? Rr : L)[i] += o * 0.42; (side ? L : Rr)[i] += o * 0.14; } }
let pk = 0; for (let i = 0; i < N; i++) { const f = Math.min(1, (N - i) / (SR * 0.12)); L[i] = Math.tanh(L[i] * 0.7) * f; Rr[i] = Math.tanh(Rr[i] * 0.7) * f; pk = Math.max(pk, Math.abs(L[i]), Math.abs(Rr[i])); }
const o = Buffer.alloc(44 + N * 4); o.write('RIFF', 0); o.writeUInt32LE(36 + N * 4, 4); o.write('WAVEfmt ', 8); o.writeUInt32LE(16, 16); o.writeUInt16LE(1, 20); o.writeUInt16LE(2, 22); o.writeUInt32LE(SR, 24); o.writeUInt32LE(SR * 4, 28); o.writeUInt16LE(4, 32); o.writeUInt16LE(16, 34); o.write('data', 36); o.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { o.writeInt16LE(Math.round((L[i] / pk) * 0.8 * 32767), 44 + i * 4); o.writeInt16LE(Math.round((Rr[i] / pk) * 0.8 * 32767), 46 + i * 4); }
mkdirSync(`${ROOT}out/motion`, { recursive: true }); writeFileSync(`${ROOT}out/motion/intro.wav`, o); console.log('intro.wav, peak before scaling', pk.toFixed(2));
