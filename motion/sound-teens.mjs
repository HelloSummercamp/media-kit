// Writes the Teens sting's soundtrack from scratch: no samples, nothing to licence. Same clock as teensHtml in loops.mjs (160 bpm).
import { writeFileSync, mkdirSync } from 'node:fs';
import { ROOT } from '../brand.mjs';
const SR = 48000, N = SR * 6, L = new Float32Array(N), Rr = new Float32Array(N), wet = new Float32Array(N);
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

// One bar per word at 0, .75, 1.5, 2.25; riser into the wipe at 3.0; logo lands at 3.65; TEENS at 4.05-4.3; long tail.
const sub = (t, m, d, g) => { let ph = 0, lp = 0; add(t, d, g, 0, 0.05, (q) => { ph += hz(m) / SR; const saw = (ph % 1) * 2 - 1; lp += (saw - lp) * (0.02 + 0.1 * Math.exp(-q * 9)); return (Math.sin(ph * 6.283) * 0.8 + lp * 0.9) * Math.min(1, q * 200) * Math.min(1, (d - q) * 25); }); };
const stab = (t, ch, d, g, k = 6) => ch.forEach((m, n) => [-0.06, 0.06].forEach((dt, s) => { let ph = Math.abs(rnd()), lp = 0; add(t, d, g, s ? 0.5 : -0.5, 0.45, (q) => { ph += hz(m + dt) / SR; const saw = (ph % 1) * 2 - 1; lp += (saw - lp) * (0.05 + 0.35 * Math.exp(-q * k)); return lp * Math.min(1, q * 200) * Math.exp(-q * k * 0.5) * Math.min(1, (d - q) * 20); }); }));
const hat = (t, g) => { let lp = 0; add(t, 0.05, g, 0.25, 0.05, (q) => { const n = rnd(); lp += (n - lp) * 0.7; return (n - lp) * Math.exp(-q * 90); }); };
const C = [60, 64, 67, 72], F = [57, 65, 69, 72], Am = [57, 64, 69, 72], G = [59, 62, 67, 74], C2 = [60, 64, 67, 72, 76];
[[0, C, 36], [0.75, F, 29], [1.5, Am, 33], [2.25, G, 31]].forEach(([t, ch, b], i) => {
  kick(t, 1.1); kick(t + 0.46875, 0.7); clap(t + 0.375, 0.55); sub(t, b, 0.34, 0.42); sub(t + 0.46875, b, 0.2, 0.34); stab(t, ch, 0.7, 0.035); strum(t, ch, 0.42); strum(t + 0.28125, ch, 0.26, true); strum(t + 0.46875, ch, 0.36); boing(t + 0.02, 72 + i * 2, 0.12, -0.2 + i * 0.13);
  for (let h = 0; h < 8; h++) hat(t + h * 0.09375, h % 2 ? 0.12 : 0.22);
  noise(t, 0.3, 0.45, 5000, 900, 9, -0.5 + i * 0.33);
});
// each track's own sound: solder clicks, keys, a string, a camera beep
[0.28, 0.33, 0.56, 0.6].forEach((t) => noise(t, 0.025, 0.7, 4200, 2600, 90, 0.4)); [1.0, 1.07, 1.16, 1.3, 1.36].forEach((t, i) => bell(t, 77 + [0, 4, 7, 9, 12][i], 0.07, -0.3, 22));
[69, 72, 76, 81].forEach((m, i) => pluck(1.7 + i * 0.1, m, 0.32, 0.2, 0.7)); [2.5, 2.69].forEach((t) => add(t, 0.07, 0.09, 0.3, 0.1, (q) => Math.sin(2 * Math.PI * 1000 * q) * Math.min(1, q * 200) * Math.min(1, (0.07 - q) * 200)));
noise(2.6, 0.75, 0.8, 300, 8000, 0, 0, 0.4, 0.7); for (let i = 0; i < 6; i++) clap(2.8125 + i * 0.0469, 0.15 + i * 0.05);
[0, 1, 2, 3].forEach((i) => noise(3.05 + i * 0.09, 0.4, 0.75, 1200, 5200, 6, -0.6 + i * 0.4, 0.4, 0.08));
kick(3.65, 1.2); sub(3.65, 31, 0.4, 0.45); noise(3.65, 0.3, 0.6, 2500, 400, 10); [0, 1, 2, 3].forEach((i) => bell(3.85 + i * 0.05, 67 + [0, 4, 7, 12][i], 0.1, -0.4 + i * 0.27, 9));
[0, 1, 2, 3, 4].forEach((i) => { kick(4.05 + i * 0.06, 0.35 + i * 0.05); noise(4.05 + i * 0.06, 0.05, 0.4, 1500, 500, 40); boing(4.05 + i * 0.06, [72, 74, 76, 79, 84][i], 0.16, -0.4 + i * 0.2); });
kick(4.35, 1.3); clap(4.35, 0.6); cymbal(4.35, 0.45, 2.6); sub(4.35, 36, 1.3, 0.4); stab(4.35, C2, 1.6, 0.05, 2.2); strum(4.35, C2, 0.5); strum(4.63, C2, 0.3, true); strum(4.82, C2, 0.42); [84, 88, 91, 96].forEach((m, i) => bell(4.75 + i * 0.07, m, 0.09, -0.3 + i * 0.2, 4));

// Room: a few feedback delays on the send
for (const [ms, g, side] of [[29.7, 0.72, 0], [37.1, 0.70, 1], [41.1, 0.69, 0], [43.7, 0.68, 1]]) { const d = Math.round(ms * SR / 1000), b = new Float32Array(d); let lp = 0; for (let i = 0; i < N; i++) { const o = b[i % d]; lp += (o - lp) * 0.45; b[i % d] = wet[i] * 0.28 + lp * g; (side ? Rr : L)[i] += o * 0.42; (side ? L : Rr)[i] += o * 0.14; } }
let pk = 0; for (let i = 0; i < N; i++) { const f = Math.min(1, (N - i) / (SR * 0.5)); L[i] = Math.tanh(L[i] * 0.7) * f; Rr[i] = Math.tanh(Rr[i] * 0.7) * f; pk = Math.max(pk, Math.abs(L[i]), Math.abs(Rr[i])); }
const o = Buffer.alloc(44 + N * 4); o.write('RIFF', 0); o.writeUInt32LE(36 + N * 4, 4); o.write('WAVEfmt ', 8); o.writeUInt32LE(16, 16); o.writeUInt16LE(1, 20); o.writeUInt16LE(2, 22); o.writeUInt32LE(SR, 24); o.writeUInt32LE(SR * 4, 28); o.writeUInt16LE(4, 32); o.writeUInt16LE(16, 34); o.write('data', 36); o.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { o.writeInt16LE(Math.round((L[i] / pk) * 0.8 * 32767), 44 + i * 4); o.writeInt16LE(Math.round((Rr[i] / pk) * 0.8 * 32767), 46 + i * 4); }
mkdirSync(`${ROOT}out/motion`, { recursive: true }); writeFileSync(`${ROOT}out/motion/teens.wav`, o); console.log('teens.wav, peak before scaling', pk.toFixed(2));
