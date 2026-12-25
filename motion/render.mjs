// Renders a seek(t) page to frames in parallel browsers, then to MP4 with sound.
// Usage: bun motion/render.mjs <piece> [fps]            full video
//        bun motion/render.mjs <piece> still 0.5 3.2    just those moments, for checking
import { chromium } from 'playwright';
import { spawnSync } from 'node:child_process';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { ROOT, KIT } from '../brand.mjs';
import { introHtml, SIZES } from './intro.mjs';
const pieces = { 'intro-wide': { ...SIZES.wide, html: () => introHtml('wide'), dur: 8, audio: 'intro.wav', out: 'summercamp-intro-16x9' }, 'intro-story': { ...SIZES.story, html: () => introHtml('story'), dur: 8, audio: 'intro.wav', out: 'summercamp-intro-9x16' } };
try { Object.assign(pieces, (await import('./loops.mjs')).pieces); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND' && !/Cannot find/.test(e.message)) throw e; }
const [name, a2, ...rest] = process.argv.slice(2), P = pieces[name], dir = `${ROOT}out/motion/${name}/`, still = a2 === 'still', fps = still ? 60 : Number(a2) || 60;
if (!P) { console.log('Pieces:', Object.keys(pieces).join(', ')); process.exit(1); }
if (!still) rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}page.html`, P.html());
const times = still ? rest.map(Number) : Array.from({ length: Math.round(P.dur * fps) }, (_, i) => i / fps);
const workers = still ? 1 : Number(process.env.WORKERS) || 4, started = Date.now(), errors = [];
await Promise.all(Array.from({ length: workers }, async (_, w) => {
  const b = await chromium.launch(), page = await b.newPage({ viewport: { width: P.W, height: P.H } });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`file://${dir}page.html`); await page.waitForFunction('window.ready', null, { timeout: 20000 });
  for (let i = w; i < times.length; i += workers) {
    await page.evaluate((t) => { seek(t); return new Promise((r) => requestAnimationFrame(() => r())); }, times[i]);
    await page.screenshot({ path: `${dir}${still ? `t${times[i].toFixed(2)}` : `f${String(i).padStart(4, '0')}`}.jpg`, type: 'jpeg', quality: still ? 80 : 95 });
  }
  await b.close();
}));
if (errors.length) { console.log('PAGE ERRORS', errors.slice(0, 3)); process.exit(1); }
if (!still) {
  const o = `${KIT}07-clips/${P.dirOut || 'logo-intro'}/`; mkdirSync(o, { recursive: true });
  const args = ['-y', '-v', 'error', '-framerate', String(fps), '-i', `${dir}f%04d.jpg`, ...(P.audio ? ['-i', `${ROOT}out/motion/${P.audio}`] : []), '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', ...(P.audio ? ['-c:a', 'aac', '-b:a', '256k', '-shortest'] : []), '-movflags', '+faststart', `${o}${P.out}.mp4`];
  const r = spawnSync('ffmpeg', args, { encoding: 'utf8' }); if (r.status) { console.log(r.stderr); process.exit(1); }
  console.log(`${P.out}.mp4`, `${times.length} frames in ${((Date.now() - started) / 1000).toFixed(0)} s`);
}
