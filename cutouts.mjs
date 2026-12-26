// Teens cut-outs: art/teens-cutouts/*.png -> 05-stickers/teens-people/*.png (black-and-white dots, white edge, hard shadow).
// Usage: bun cutouts.mjs [name ...]. Needs a Mac, because the cutting is done by cutout.swift.
import sharp from 'sharp'; import { chromium } from 'playwright';
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs'; import { spawnSync } from 'node:child_process';
import { KIT, ROOT, P } from './brand.mjs';
const only = process.argv.slice(2), tmp = `${ROOT}out/cut/`, out = `${KIT}05-stickers/teens-people/`; mkdirSync(tmp, { recursive: true }); mkdirSync(out, { recursive: true });
const names = readdirSync(`${ROOT}art/teens-cutouts`).filter((f) => f.endsWith('.png')).map((f) => f.slice(0, -4)).filter((n) => !only.length || only.includes(n));
const r = spawnSync('swift', [`${ROOT}cutout.swift`, ...names.flatMap((n) => [`${ROOT}art/teens-cutouts/${n}.png`, `${tmp}${n}.png`])], { stdio: 'inherit' }); if (r.status) process.exit(1);
const b = await chromium.launch();
await Promise.all(names.map(async (n) => {
  const { data: g, info: { width: W, height: H } } = await sharp(`${tmp}${n}.png`).resize({ width: 1500, height: 1500, fit: 'inside' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true }), o = Buffer.alloc(W * H * 4), S = 8.5;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4, l = Math.min(1, Math.pow((0.3 * g[i] + 0.59 * g[i + 1] + 0.11 * g[i + 2]) / 255, 0.95) * 1.06);
    const u = (x + y) * 0.7071 / S, v = (x - y) * 0.7071 / S, dot = 0.25 * (Math.cos(u * 2 * Math.PI) + Math.cos(v * 2 * Math.PI));
    const k = Math.max(0, Math.min(1, ((l - 0.5) * 1.45 + 0.5 + dot * 0.55 - 0.5) * 1.7 + 0.5));
    o[i] = 21 + k * 234; o[i + 1] = 19 + k * 234; o[i + 2] = 31 + k * 222; o[i + 3] = g[i + 3] > 120 ? 255 : 0;
  }
  await sharp(o, { raw: { width: W, height: H, channels: 4 } }).png().toFile(`${tmp}h-${n}.png`);
  const f = `${tmp}${n}.html`, e = 12, page = await b.newPage({ viewport: { width: W + 80, height: H + 80 } });
  writeFileSync(f, `<body style="margin:0"><img src="h-${n}.png" style="display:block;padding:18px 40px 42px 18px;filter:${[[e, 0], [-e, 0], [0, e], [0, -e]].map(([a, c]) => `drop-shadow(${a}px ${c}px 0 #fff)`).join(' ')} drop-shadow(15px 17px 0 ${P.ink})">`);
  await page.goto(`file://${f}`); const png = await page.locator('img').screenshot({ omitBackground: true }); await page.close();
  await sharp(png).png({ palette: true, colours: 64 }).toFile(`${out}${n}.png`);
}));
await b.close(); console.log(names.length, 'cut-outs done');
