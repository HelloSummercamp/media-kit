// Repeating tiles. Every tile joins seamlessly: anything crossing an edge is drawn again on the other side.
import { K, T } from './brand.mjs';
import { mark, SQ, TONE } from './teens.mjs';
import { sun } from './logos.mjs';
const rect = (w, h, f) => `<rect width="${w}" height="${h}" fill="${f}"/>`;
const wrap = (w, h, body) => [-1, 0, 1].flatMap((i) => [-1, 0, 1].map((j) => `<g transform="translate(${i * w} ${j * h})">${body}</g>`)).join('');
const at = (x, y, r, s, b) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`;
const ol = `stroke="${K.ink}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
const D = {
  star: (c) => `<path d="M0-38 11-13 38-11 17 7 24 34 0 19-24 34-17 7-38-11-11-13Z" fill="${c}" ${ol}/>`,
  heart: (c) => `<path d="M0 32C-46 2-34-34-10-28-3-26 0-18 0-18S3-26 10-28C34-34 46 2 0 32Z" fill="${c}" ${ol}/>`,
  kite: `<path d="M0 44C-12 58 14 68 0 86" fill="none" ${ol}/><path d="M0-50 34-6 0 44-34-6Z" fill="${K.coral}" ${ol}/><path d="M0-50V44H0L34-6H-34" fill="none" ${ol}/>`,
  tent: `<path d="M0-40 54 36H-54Z" fill="${K.coral}" ${ol}/><path d="M0-8 18 36H-18Z" fill="${K.ink}"/>`,
  leaf: `<path d="M-34 30C-40-20 0-40 36-34 36 6 14 38-34 30ZM-34 30 14-14" fill="${K.grass}" ${ol}/>`,
  cloud: `<path d="M-46 22C-66 22-62-8-40-6-36-34 4-36 10-14 32-24 54 0 36 20 34 22 30 22 26 22Z" fill="#fff" ${ol}/>`,
  wave: (c) => `<path d="M-50 0q12-18 25 0t25 0 25 0 25 0" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`,
  note: (c) => `<path d="M-14 26V-26L22-34V18" fill="none" ${ol}/><ellipse cx="-24" cy="26" rx="12" ry="9" fill="${c}" ${ol}/><ellipse cx="12" cy="18" rx="12" ry="9" fill="${c}" ${ol}/>`,
  ball: `<circle r="32" fill="#fff" ${ol}/><path d="M0-32C-22-12-22 12 0 32M0-32C22-12 22 12 0 32" fill="${K.sky}" ${ol}/>`,
};
const doodles = [
  at(110, 110, 0, 1, sun(0, 0, 32, { sw: 5 })), at(300, 90, -12, 1, D.kite), at(500, 120, 8, 1, D.star(K.yellow)), at(690, 90, 0, 1, D.cloud),
  at(60, 320, 14, 1, D.heart(K.coral)), at(230, 330, 0, 1, D.wave(K.grass)), at(420, 300, -6, 1, D.tent), at(620, 310, 12, 1, D.note(K.sky)), at(760, 260, 20, 0.6, D.star(K.coral)),
  at(130, 540, 0, 1, D.cloud), at(320, 530, 16, 1, D.leaf), at(520, 530, 0, 1, D.ball), at(700, 520, -10, 1, D.wave(K.coral)),
  at(60, 720, -14, 1, D.note(K.yellow)), at(230, 710, 10, 0.8, D.star(K.sky)), at(410, 710, 0, 1, D.wave(K.sky)), at(580, 710, -10, 1, D.heart(K.yellow)), at(730, 700, 6, 0.9, D.leaf),
].join('');
const line = (a) => a.replace(/fill="(?!none)[^"]+"/g, 'fill="none"').replace(/stroke="#[^"]+"/g, 'stroke="#fff"');

const FL = [K.coral, K.yellow, K.sky, K.grass, '#fff'];
const flags = (y, o) => `<path d="M0 ${y}Q200 ${y + 70} 400 ${y}T800 ${y}" fill="none" stroke="none"/>` + [0, 1].map((k) => `<path d="M${k * 400} ${y}Q${k * 400 + 200} ${y + 76} ${k * 400 + 400} ${y}" fill="none" ${ol}/>` + Array.from({ length: 5 }, (_, i) => { const t = (i + 0.5) / 5, x = k * 400 + t * 400, yy = y + 152 * t * (1 - t), s = (152 * (1 - 2 * t)) / 400; return `<g transform="translate(${x} ${yy}) rotate(${Math.atan(s) * 57.3})"><path d="M-27 0H27L0 58Z" fill="${FL[(i + k * 5 + o) % 5]}" ${ol}/></g>`; }).join('')).join('');
// Tea terraces: rows of hills, each row in front of the last.
const hill = (y, c, o) => `<path d="M${-200 + o} ${y + 60}Q${o} ${y - 80} ${200 + o} ${y + 60}T${600 + o} ${y + 60}" fill="none"/>` + [-1, 0, 1, 2].map((i) => { const x = i * 400 + o; return `<g><path d="M${x - 230} ${y + 220}V${y + 100}Q${x} ${y - 90} ${x + 230} ${y + 100}V${y + 220}Z" fill="${c}" ${ol}/>${[40, 80, 120].map((d) => `<path d="M${x - 200 + d * 0.9} ${y + 84 + d * 0.35}Q${x} ${y - 70 + d * 1.15} ${x + 200 - d * 0.9} ${y + 84 + d * 0.35}" fill="none" stroke="${K.ink}" stroke-width="4" stroke-linecap="round" opacity=".55"/>`).join('')}</g>`; }).join('');
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const confetti = Array.from({ length: 64 }, (_, i) => { const x = (i % 8) * 100 + 20 + rnd() * 60, y = Math.floor(i / 8) * 100 + 20 + rnd() * 60, c = [K.coral, K.grass, K.sky, K.yellow, '#fff'][i % 5], r = rnd() * 180; return at(x, y, r, 1, [`<rect x="-16" y="-6" width="32" height="12" rx="6" fill="${c}"/>`, `<circle r="10" fill="${c}"/>`, `<path d="M-14 10 0-14 14 10Z" fill="${c}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`][i % 3]); }).join('');
const gingham = `${rect(200, 200, K.cream)}<g fill="${K.coral}"><rect width="100" height="200" opacity=".45"/><rect width="200" height="100" opacity=".45"/></g>`;

// Teens
const sqNames = Object.keys(SQ);
const squiggles = (cols) => wrap(800, 800, Array.from({ length: 36 }, (_, i) => { const r = Math.floor(i / 6), q = i % 6; return `<g transform="translate(${q * 133.33 + (r % 2) * 66 + 26} ${r * 133.33 + 26}) scale(.78) rotate(${(i * 47) % 64 - 32} 50 50)">${mark(sqNames[(q * 3 + r * 5) % 8], cols[(q + r * 2) % cols.length], 11)}</g>`; }).join(''));
const paper = Array.from({ length: 25 }, (_, i) => { const r = Math.floor(i / 5), q = i % 5, c = [T.lime, T.pink, T.cyan, T.coral, T.cream][(q + r * 2) % 5];
  return at(q * 160 + (r % 2) * 80 + 40, r * 160 + 70, (i * 67) % 90 - 45, 1, [`<circle r="50" fill="${c}"/>`, `<path d="M-68-34-62 36 68 30 64-38Z" fill="${c}"/>`, `<path d="M-58 28A58 58 0 0 1 58 28Z" fill="${c}"/>`, `<path d="M-62 6-31-30 0 6 31-30 62 6" fill="none" stroke="${c}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`][(q + r * 3) % 4]); }).join('');
const chat = [[40, 40, 250, '#fff', 0], [430, 100, 170, T.lime, 1], [90, 200, 150, T.pink, 0], [340, 260, 280, '#fff', 1], [20, 360, 210, T.lime, 0], [400, 420, 190, T.pink, 1], [110, 520, 270, '#fff', 0], [500, 560, 230, T.lime, 1]].map(([x, y, w, c, me], i) => `<g transform="translate(${x} ${y})"><path d="M36 0H${w - 36}A36 36 0 0 1 ${w} 36V${me ? 62 : 36}A${me ? 10 : 36} ${me ? 10 : 36} 0 0 1 ${me ? w - 10 : w - 36} 72H${me ? 36 : 10}A${me ? 36 : 10} ${me ? 36 : 10} 0 0 1 0 ${me ? 36 : 62}V36A36 36 0 0 1 36 0Z" fill="${c}"/>${i % 3 === 2 ? [0, 1, 2].map((k) => `<circle cx="${w / 2 - 26 + k * 26}" cy="36" r="8" fill="${T.ink}"/>`).join('') : `<rect x="34" y="30" width="${w - 68}" height="12" rx="6" fill="${T.ink}"/>`}</g>`).join('');

export const patterns = {
  kids: {
    'doodles-cream': { w: 800, h: 800, body: rect(800, 800, K.cream) + wrap(800, 800, doodles) },
    'doodles-sky': { w: 800, h: 800, body: rect(800, 800, K.sky) + `<g opacity=".55">${line(wrap(800, 800, doodles))}</g>` },
    'doodles-coral': { w: 800, h: 800, body: rect(800, 800, K.coral) + `<g opacity=".5">${line(wrap(800, 800, doodles))}</g>` },
    bunting: { w: 800, h: 400, body: rect(800, 400, K.butter) + flags(40, 0) + `<g transform="translate(-200 0)">${flags(240, 2)}<g transform="translate(800 0)">${flags(240, 2)}</g></g>` },
    'tea-hills': { w: 400, h: 320, body: rect(400, 320, K.grass) + [-160, 0, 160, 320].map((y, i) => hill(y, [K.grass, '#5CC48B'][i % 2], i % 2 ? 200 : 0)).join('') },
    'confetti-ink': { w: 800, h: 800, body: rect(800, 800, K.ink) + confetti },
    gingham: { w: 200, h: 200, body: gingham },
  },
  teens: {
    'squiggles-cream': { w: 800, h: 800, body: rect(800, 800, T.cream) + squiggles([T.violet, T.coral, T.cyan, T.ink]) },
    'squiggles-lime': { w: 800, h: 800, body: rect(800, 800, T.lime) + squiggles([T.ink]) },
    'squiggles-violet': { w: 800, h: 800, body: rect(800, 800, T.violet) + squiggles([TONE.violet]) },
    'cut-paper': { w: 800, h: 800, body: rect(800, 800, T.violet) + wrap(800, 800, paper) },
    'print-dots': { w: 480, h: 480, body: rect(480, 480, T.coral) + `<g fill="${T.cream}">${Array.from({ length: 800 }, (_, i) => { const r = i % 40, q = Math.floor(i / 40), x = q * 24 + (r % 2) * 12, y = r * 12, v = 0.5 + 0.5 * Math.sin((x / 480) * 2 * Math.PI + 1.3 * Math.sin((y / 480) * 2 * Math.PI)); return `<circle cx="${x}" cy="${y}" r="${(1 + v * 7.2).toFixed(2)}"/>${x < 9 ? `<circle cx="${x + 480}" cy="${y}" r="${(1 + v * 7.2).toFixed(2)}"/>` : ''}${y < 9 ? `<circle cx="${x}" cy="${y + 480}" r="${(1 + v * 7.2).toFixed(2)}"/>` : ''}`; }).join('')}</g>` },
    'group-chat': { w: 800, h: 640, body: rect(800, 640, T.cyan) + wrap(800, 640, chat) },
  },
};
