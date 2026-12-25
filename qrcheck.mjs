// Reads the QR code back out of every finished post and QR file. Usage: bun qrcheck.mjs
import sharp from 'sharp'; import jsQR from 'jsqr'; import { readdirSync } from 'node:fs'; import { KIT } from './brand.mjs';
const list = ['09-qr-codes', ...['kids', 'teens'].flatMap((g) => ['feed-4x5', 'story-9x16'].map((s) => `08-socials/${g}/${s}`))].flatMap((d) => readdirSync(KIT + d).filter((f) => /\.(png|jpg)$/.test(f)).map((f) => `${d}/${f}`));
let bad = 0; for (const f of list) { const { data, info } = await sharp(KIT + f).flatten({ background: '#fff' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); const c = jsQR(new Uint8ClampedArray(data), info.width, info.height); if (!c) bad++; console.log(c ? c.data : 'NOT READ', f); }
console.log(bad ? `${bad} not read` : `all ${list.length} read`);
