// Turns the raw Artlist clips in art/clips into kit clips. Usage: bun clips.mjs [name-prefix ...]
// 07-clips/scenes: text-free, 1080x1920. 07-clips/with-words: the same clip with the matching post's words on top.
import { readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';
import { KIT, ROOT } from './brand.mjs';
import { posts, html } from './posts.mjs';
const only = process.argv.slice(2), WORDS = { 'kids-games': 'kids-02', 'kids-skits': 'kids-04', 'kids-story': 'kids-06', 'kids-mystery': 'kids-07', 'teens-night': 'teens-01', 'teens-hardware': 'teens-02', 'teens-music': 'teens-04' };
const run = (...a) => new Promise((ok, no) => { const p = spawn('ffmpeg', ['-y', '-v', 'error', ...a], { stdio: ['ignore', 'inherit', 'inherit'] }); p.on('close', (c) => (c ? no(new Error('ffmpeg failed')) : ok())); });
const OUT = ['-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an'];
const names = readdirSync(`${ROOT}art/clips`).filter((f) => f.endsWith('.mp4')).map((f) => f.slice(0, -4)).filter((n) => !only.length || only.some((o) => n.startsWith(o)));
for (const d of ['07-clips/scenes', '07-clips/with-words']) mkdirSync(`${KIT}${d}`, { recursive: true });
mkdirSync(`${ROOT}out/clips`, { recursive: true });
const b = await chromium.launch();
await Promise.all(names.map(async (n) => {
  const src = `${ROOT}art/clips/${n}.mp4`, up = 'scale=1080:-2:flags=lanczos,crop=1080:1920,unsharp=5:5:0.5', p = posts.find((q) => q.n.startsWith(WORDS[n]));
  const page = await b.newPage({ viewport: { width: 1080, height: 1920 } }), file = `${ROOT}out/clips/${n}.html`, png = `${ROOT}out/clips/${n}.png`;
  writeFileSync(file, html(p, true).replace('</style>', '.bg{display:none}body.teens{background:none!important}</style>'));
  await page.goto(`file://${file}`); await page.evaluate(() => document.fonts.ready); await page.screenshot({ path: png, omitBackground: true }); await page.close();
  const z = p.zoom || 1, W = Math.round((1080 * z) / 2) * 2;
  await Promise.all([
    run('-i', src, '-vf', up, ...OUT, `${KIT}07-clips/scenes/${n}.mp4`),
    run('-i', src, '-i', png, '-filter_complex', `[0:v]${up}${z > 1 ? `,scale=${W}:-2,crop=1080:1920:(iw-1080)/2:0` : ''}[v];[v][1:v]overlay=0:0:format=auto`, ...OUT, `${KIT}07-clips/with-words/${n}.mp4`),
  ]);
  console.log(n, 'done');
}));
await b.close();
