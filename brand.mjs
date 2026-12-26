// Colours, fonts and the logo as real outlines. Everything else imports from here.
import { readFileSync } from 'node:fs';
import opentype from 'opentype.js';
export const ROOT = new URL('./', import.meta.url).pathname;
export const KIT = `${ROOT}summercamp-media-kit/`;
export const K = { coral: '#FF6B4A', grass: '#2EAD6B', sky: '#6FB7F2', yellow: '#FFD43B', butter: '#FFE89A', cream: '#FFF8EC', ink: '#1B1B2F', blue: '#1F6FC5', green: '#22995B', purple: '#7B5BD6' };
export const T = { ink: '#15131F', cream: '#FFF6E6', lime: '#C8F03C', cyan: '#4CC9F0', coral: '#FF6F59', violet: '#9B7BFF', pink: '#FF9AD5' };
export const P = T;
export const TRACKS = [
  { id: 'hardware', name: 'Hardware', line: 'build it', color: T.lime },
  { id: 'software', name: 'Software', line: 'code it', color: T.cyan },
  { id: 'music', name: 'Music', line: 'play it', color: T.coral },
  { id: 'movies', name: 'Movies', line: 'film it', color: T.pink },
];
export const FONT_CSS = `
@font-face{font-family:Baloo;src:url(file://${KIT}03-fonts/kids/Baloo2-Variable.ttf);font-weight:400 800}
@font-face{font-family:Nunito;src:url(file://${KIT}03-fonts/kids/Nunito-Variable.ttf);font-weight:200 1000}
@font-face{font-family:Gaegu;src:url(file://${KIT}03-fonts/kids/Gaegu-Bold.ttf);font-weight:700}
@font-face{font-family:Unbounded;src:url(file://${KIT}03-fonts/teens/Unbounded-Variable.ttf);font-weight:200 900}
@font-face{font-family:Inter;src:url(file://${KIT}03-fonts/teens/Inter-Variable.ttf);font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}`;
const load = (p) => { const b = readFileSync(`${KIT}03-fonts/${p}`); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
// Unbounded's angled cuts (E, B, d) are part of the typeface, not a rendering fault.
const baloo = load('kids/Baloo2-ExtraBold.ttf'), unb = load('teens/Unbounded-Black.ttf');
// Lays letters out one by one so each can be coloured or animated.
function run(font, text, size, x0 = 0, track = 0) {
  let x = x0; const letters = [];
  for (const c of text) { const w = font.getAdvanceWidth(c, size) + track; letters.push({ c, d: font.getPath(c, x, 0, size).toPathData(2), x, w }); x += w; }
  return { letters, width: x - x0 };
}
export const kidsRun = (t, s, x, tr) => run(baloo, t, s, x, tr);
export const teensRun = (t, s, x, tr) => run(unb, t, s, x, tr);
