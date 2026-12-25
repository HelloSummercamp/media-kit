// Makes text-free pictures with Gemini. Usage: bun gen.mjs [name-prefix ...]
// Without names, makes only what is missing. With names, remakes those. Needs GEMINI_API_KEY.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import sharp from 'sharp';
import { art } from './art.mjs';
const only = process.argv.slice(2), here = new URL('./', import.meta.url).pathname;
const model = process.env.GEMINI_MODEL || 'gemini-3.1-flash-image';
async function call(a, aspectRatio) {
  const refs = await Promise.all(a.refs.map(async (r) => ({ inlineData: { mimeType: 'image/jpeg', data: (await sharp(readFileSync(`${here}sources/${r}`)).flatten({ background: '#fff' }).jpeg().toBuffer()).toString('base64') } })));
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST', signal: AbortSignal.timeout(150000),
    headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: `${a.style}\n\nReferences show style only; make a new picture.\n\nScene: ${a.prompt}` }, ...refs] }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio, imageSize: '2K' } } }),
  });
  const j = await res.json(), part = j.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
  if (!part) throw new Error(`${res.status} ${j.error?.message || j.candidates?.[0]?.finishReason || ''}`);
  return Buffer.from(part.inlineData.data, 'base64');
}
const jobs = Object.entries(art).flatMap(([n, a]) => (a.ratios || ['4:5', '9:16']).map((r) => [`${n}-${r.replace(':', 'x')}`, a, r]))
  .filter(([n]) => only.length ? only.some((o) => n.startsWith(o)) : !existsSync(`${here}art/${n}.png`));
const run = async () => { for (let j; (j = jobs.shift());) { const [n, a, r] = j; for (let t = 1; t <= 3; t++) { try { writeFileSync(`${here}art/${n}.png`, await sharp(await call(a, r)).png().toBuffer()); console.log('ok', n); break; } catch (e) { console.log(t < 3 ? 'retry' : 'FAIL', n, String(e.message).slice(0, 150)); await new Promise((s) => setTimeout(s, 3000 * t)); } } } };
await Promise.all(Array.from({ length: 6 }, run));
