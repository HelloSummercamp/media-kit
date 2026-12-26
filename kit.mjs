// Builds logos, colours, patterns, stickers, scenes and QR codes.
// Usage: bun kit.mjs [logos|colours|patterns|cutouts|pieces|scenes|qr]
import { writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import sharp from 'sharp';
import QRCode from 'qrcode';
import { K, T, KIT, ROOT } from './brand.mjs';
import { kids, teens } from './logos.mjs';
import { patterns } from './patterns.mjs';
import { mark, SQ } from './teens.mjs';
const want = process.argv.slice(2), on = (n) => !want.length || want.includes(n);
const out = (p) => { mkdirSync(`${KIT}${p}`, { recursive: true }); return `${KIT}${p}`; };
const png = (svg, file, width) => sharp(Buffer.from(svg), { density: 200 }).resize({ width }).png().toFile(file);

if (on('logos')) for (const [d, set] of [['01-logo/kids/', kids], ['01-logo/teens/', teens]])
  await Promise.all(Object.entries(set).map(([n, s]) => { writeFileSync(`${out(d)}${n}.svg`, s); return png(s, `${out(d)}${n}.png`, n.includes('icon') ? 1024 : 2400); }));

if (on('colours')) for (const [n, names, bg] of [
  ['kids', { Coral: K.coral, Grass: K.grass, Sky: K.sky, Sunny: K.yellow, Butter: K.butter, Cream: K.cream, Ink: K.ink, 'Button green': K.green }, K.cream],
  ['teens', { Lime: T.lime, Cyan: T.cyan, Coral: T.coral, Violet: T.violet, Pink: T.pink, Cream: T.cream, Ink: T.ink }, T.cream],
]) {
  const e = Object.entries(names);
  const ink = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); return r * 0.299 + g * 0.587 + b * 0.114 < 140 ? '#fff' : '#111'; };
  writeFileSync(`${out('02-colours/')}${n}.txt`, e.map(([a, h]) => `${a.padEnd(18)}${h}`).join('\n') + '\n');
  await png(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="800"><rect width="1600" height="800" fill="${bg}"/>${e.map(([a, h], i) => `<g transform="translate(${(i % 4) * 400} ${Math.floor(i / 4) * 400})"><rect width="400" height="400" fill="${h}"/><text x="30" y="335" font-family="Arial" font-weight="700" font-size="30" fill="${ink(h)}">${a}</text><text x="30" y="370" font-family="Arial" font-size="24" fill="${ink(h)}">${h}</text></g>`).join('')}</svg>`, `${out('02-colours/')}${n}.png`, 1600);
}

if (on('patterns')) for (const [group, set] of Object.entries(patterns)) await Promise.all(Object.entries(set).map(async ([n, p]) => {
  const d = out(`04-patterns/${group}/`), tile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p.w} ${p.h}" width="${p.w}" height="${p.h}">${p.body}</svg>`;
  writeFileSync(`${d}${n}-tile.svg`, tile);
  const t = await sharp(Buffer.from(tile)).resize(p.w, p.h).png().toBuffer();
  await sharp(t).toFile(`${d}${n}-tile.png`);
  await sharp({ create: { width: 1920, height: 1920, channels: 3, background: '#fff' } }).composite([{ input: t, tile: true, gravity: 'northwest' }]).jpeg({ quality: 90 }).toFile(`${d}${n}-1920.jpg`);
}));

// Finds each item on a magenta sheet, removes the magenta and saves it with a clean white edge.
async function cut(file, names, dir, joined) {
  const { data, info } = await sharp(`${ROOT}art/${file}.jpg`).resize({ width: 2752, kernel: 'lanczos3' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info, a = new Uint8Array(W * H), lab = new Int32Array(W * H), boxes = [];
  const pink = (p) => Math.min(data[p * 3], data[p * 3 + 2]) - data[p * 3 + 1];
  for (let i = 0; i < W * H; i++) { const m = pink(i); a[i] = m > 150 ? 0 : m > 60 ? Math.round((255 * (150 - m)) / 90) : 255; }
  // Joined sheets: neighbours' white edges touch, so find each figure by its inked artwork first and share out the white after.
  const white = (p) => data[p * 3] > 225 && data[p * 3 + 1] > 225 && data[p * 3 + 2] > 225, solid = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) solid[i] = a[i] > (joined ? 250 : 128) && !(joined && (white(i) || pink(i) > 25)) ? 1 : 0;
  for (let s = 0; s < W * H; s++) if (solid[s] && !lab[s]) {
    const b = { id: boxes.length + 1, x0: W, y0: H, x1: 0, y1: 0, n: 0 }, q = [s]; lab[s] = b.id; boxes.push(b);
    while (q.length) { const p = q.pop(), x = p % W, y = (p / W) | 0; b.n++; b.x0 = Math.min(b.x0, x); b.x1 = Math.max(b.x1, x); b.y0 = Math.min(b.y0, y); b.y1 = Math.max(b.y1, y); for (const n of [x ? p - 1 : -1, x < W - 1 ? p + 1 : -1, p - W, p + W]) if (n >= 0 && n < W * H && solid[n] && !lab[n]) { lab[n] = b.id; q.push(n); } }
  }
  if (joined) {
    const keep = new Set(boxes.filter((b) => b.n > 20000).map((b) => b.id)); let ring = [];
    for (let i = 0; i < W * H; i++) { if (!keep.has(lab[i])) lab[i] = 0; else ring.push(i); }
    while (ring.length) { const next = []; for (const p of ring) { const x = p % W, b = boxes[lab[p] - 1]; for (const n of [x ? p - 1 : -1, x < W - 1 ? p + 1 : -1, p - W, p + W]) if (n >= 0 && n < W * H && a[n] > 128 && !lab[n]) { lab[n] = lab[p]; const X = n % W, Y = (n / W) | 0; b.x0 = Math.min(b.x0, X); b.x1 = Math.max(b.x1, X); b.y0 = Math.min(b.y0, Y); b.y1 = Math.max(b.y1, Y); next.push(n); } } ring = next; }
  }
  const big = boxes.filter((b) => b.n > 20000), rh = H / (names.length > 8 ? 3 : 1), row = (b) => Math.floor((b.y0 + b.y1) / 2 / rh);
  big.sort((p, q) => row(p) - row(q) || p.x0 - q.x0);
  console.log(file, 'found', big.length, 'of', names.length);
  await Promise.all(big.map(async (b, k) => {
    const pad = 8, w = b.x1 - b.x0 + 1 + pad * 2, h = b.y1 - b.y0 + 1 + pad * 2, o = Buffer.alloc(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const X = b.x0 - pad + x, Y = b.y0 - pad + y; if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
      const p = Y * W + X; if (lab[p] && lab[p] !== b.id) continue;
      if (!lab[p]) { let near = false; for (let dy = -3; dy <= 3 && !near; dy++) for (let dx = -3; dx <= 3; dx++) if (lab[(Y + dy) * W + X + dx] === b.id) { near = true; break; } if (!near) continue; } // soft edge pixels only count beside their own item
      let c = [data[p * 3], data[p * 3 + 1], data[p * 3 + 2]];
      if (a[p] < 255) c = [250, 250, 250]; // half-magenta edge pixels become the white sticker edge
      else if (pink(p) > 14) { for (let dy = -5; dy <= 5; dy++) for (let dx = -5; dx <= 5; dx++) if (a[(Y + dy) * W + X + dx] < 128) c = [250, 250, 250]; }
      o.set([...c, a[p]], (y * w + x) * 4);
    }
    await sharp(o, { raw: { width: w, height: h, channels: 4 } }).png().toFile(`${out(dir)}${names[k] || `extra-${k}`}.png`);
  }));
}
if (on('cutouts')) await Promise.all([
  cut('kids-cast-sheet', ['wave', 'point', 'jump', 'cheer', 'flag', 'thumbs-up'], '05-stickers/kids-characters/', true),
  cut('kids-sticker-sheet', ['tent', 'lantern', 'backpack', 'kite', 'bus', 'whistle', 'gift', 'bible', 'tea', 'water-balloon', 'megaphone', 'sun'], '05-stickers/kids/'),
  cut('teens-sticker-sheet', ['3d-printer', 'robot', 'soldering-iron', 'laptop', 'phone', 'chip', 'guitar', 'mic', 'headphones', 'clapperboard', 'gimbal', 'tools'], '05-stickers/teens/'),
]);

// Loose pieces for making teens posts by hand: squiggles, blank tape and blank chat bubbles, see-through.
if (on('pieces')) {
  const all = [], add = (n, w, h, body) => all.push([n, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`]), cols = { white: '#fff', ...T };
  for (const n of Object.keys(SQ)) for (const c of ['ink', 'coral', 'violet', 'white']) add(`squiggle-${n}-${c}`, 124, 124, `<g transform="translate(12 12)">${mark(n, cols[c], 11)}</g>`);
  for (const c of ['white', 'lime', 'pink', 'cyan']) add(`tape-${c}`, 600, 100, `<path d="M0 4 9 0 588 3 600 96 582 100 12 97Z" fill="${cols[c]}"/>`);
  for (const c of ['white', 'lime', 'pink', 'ink']) for (const me of [0, 1]) add(`bubble-${me ? 'right' : 'left'}-${c}`, 600, 160, me ? `<path d="M70 0H530A70 70 0 0 1 600 70V144A16 16 0 0 1 584 160H70A70 70 0 0 1 0 90V70A70 70 0 0 1 70 0Z" fill="${cols[c]}"/>` : `<path d="M70 0H530A70 70 0 0 1 600 70V90A70 70 0 0 1 530 160H16A16 16 0 0 1 0 144V70A70 70 0 0 1 70 0Z" fill="${cols[c]}"/>`);
  await Promise.all(all.flatMap(([n, s]) => { const d = out('05-stickers/teens-pieces/'); writeFileSync(`${d}${n}.svg`, s); return png(s, `${d}${n}.png`, n.startsWith('squiggle') ? 600 : 1500); }));
}

// Kids scenes at story size (teens scenes come from posts.mjs), plus a feed crop that keeps the people and about a third of the empty top.
if (on('scenes')) await Promise.all(readdirSync(`${ROOT}art`).filter((f) => f.startsWith('kids-') && !f.includes('sheet') && f.endsWith('.jpg')).map(async (f) => {
  const g = f.split('-')[0], n = f.slice(g.length + 1);
  const big = await sharp(`${ROOT}art/${f}`).resize(1080, 1920, { kernel: 'lanczos3', fit: 'cover' }).sharpen({ sigma: 0.8 }).toBuffer();
  await sharp(big).jpeg({ quality: 92 }).toFile(`${out(`06-scenes/${g}/story-9x16/`)}${n}`);
  await sharp(big).extract({ left: 0, top: 480, width: 1080, height: 1350 }).jpeg({ quality: 92 }).toFile(`${out(`06-scenes/${g}/feed-4x5/`)}${n}`);
}));

if (on('qr')) for (const [n, u] of Object.entries({ website: 'https://hellosummercamp.com', teens: 'https://hellosummercamp.com/teens', 'add-my-kids': 'https://hellosummercamp.com/login?next=/family' })) {
  const d = out('09-qr-codes/'), o = { margin: 2, errorCorrectionLevel: 'M', color: { dark: '#1B1B2F', light: '#ffffff' } };
  writeFileSync(`${d}qr-${n}.svg`, await QRCode.toString(u, { ...o, type: 'svg' }));
  await QRCode.toFile(`${d}qr-${n}.png`, u, { ...o, width: 1200 });
}
console.log('kit done');
