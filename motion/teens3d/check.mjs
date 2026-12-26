// Checks every rendered frame: the letters must stay dark ink, never flat black. bun motion/teens3d/check.mjs [folder…]
import sharp from 'sharp'; import { existsSync } from 'node:fs';
let bad = 0, all = 0;
for (const f of process.argv.slice(2).length ? process.argv.slice(2) : ['wide', 'story']) for (let i = f.includes('loop') ? 0 : 45; i < 285; i++) {
  const p = ['jpg', 'png'].map((e) => `out/logo3d/${f}/f${String(i).padStart(4, '0')}.${e}`).find(existsSync); if (!p) continue; all++;
  const { data } = await sharp(p).flatten({ background: '#9B7BFF' }).resize(480).raw().toBuffer({ resolveWithObject: true }); let n = 0, z = 0;
  for (let k = 0; k < data.length; k += 3) { const m = Math.max(data[k], data[k + 1], data[k + 2]); if (m < 75) { n++; if (m < 6) z++; } }
  if (!n || z / n > .1) { bad++; console.log('BAD', p); }
}
console.log(all, 'frames checked,', bad, 'bad');
