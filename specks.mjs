// Tidies cut-out stickers: removes loose pixels off the main shape, and turns pink-tinted dots on the white edge back to white. Run after `bun kit.mjs cutouts`.
import sharp from 'sharp'; import { readdirSync } from 'node:fs'; import { KIT } from './brand.mjs';
for (const g of ['kids', 'kids-characters', 'teens']) for (const f of readdirSync(`${KIT}05-stickers/${g}`)) {
  const p = `${KIT}05-stickers/${g}/${f}`, { data: d, info: { width: w, height: h } } = await sharp(p).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const lab = new Int32Array(w * h), size = [0]; 
  for (let s = 0; s < w * h; s++) { if (lab[s] || d[s * 4 + 3] < 40) continue; const id = size.push(0) - 1, st = [s]; lab[s] = id; while (st.length) { const q = st.pop(), x = q % w; size[id]++; for (const n of [q - w, q + w, x ? q - 1 : -1, x < w - 1 ? q + 1 : -1]) if (n >= 0 && n < w * h && !lab[n] && d[n * 4 + 3] >= 40) { lab[n] = id; st.push(n); } } }
  const top = size.indexOf(Math.max(...size)); let gone = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!d[i * 4 + 3] || lab[i] === top) continue; let near = false; for (let a = -2; a <= 2 && !near; a++) for (let b = -2; b <= 2; b++) { const X = x + b, Y = y + a; if (X >= 0 && X < w && Y >= 0 && Y < h && lab[Y * w + X] === top) { near = true; break; } } if (!near) { d[i * 4 + 3] = 0; gone++; } }
  let pink = 0; if (g !== 'teens') for (let i = 0; i < w * h * 4; i += 4) { const lo = Math.min(d[i], d[i + 2]); if (d[i + 3] && lo > 150 && lo - d[i + 1] > 8 && Math.abs(d[i] - d[i + 2]) < 50) { d[i] = d[i + 1] = d[i + 2] = 250; pink++; } }
  if (gone || pink) { await sharp(d, { raw: { width: w, height: h, channels: 4 } }).png({ compressionLevel: 9 }).toFile(p); console.log(g, f, 'cleared', gone, 'pink dots', pink); }
}
