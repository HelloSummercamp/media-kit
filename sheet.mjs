// Contact sheet for checking many images at once: bun sheet.mjs out.jpg cols cellW cellH file...
import sharp from 'sharp';
const [out, c, w, h, ...files] = process.argv.slice(2); const [C, W, H] = [c, w, h].map(Number);
const comps = [];
for (const [i, f] of files.entries()) {
  const left = (i % C) * W, top = Math.floor(i / C) * H;
  comps.push({ input: await sharp(f).resize(W - 12, H - 28, { fit: 'inside' }).toBuffer(), left: left + 6, top: top + 4 });
  comps.push({ input: Buffer.from(`<svg width="${W}" height="22"><text x="6" y="16" font-family="Arial" font-size="14">${f.split('/').pop()}</text></svg>`), left, top: top + H - 24 });
}
await sharp({ create: { width: C * W, height: Math.ceil(files.length / C) * H, channels: 3, background: '#bbb' } }).composite(comps).jpeg({ quality: 88 }).toFile(out);
