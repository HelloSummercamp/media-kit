// Logo drawings as SVG strings. kit.mjs saves them; motion.mjs animates the same pieces.
import { K, T, TRACKS, kidsRun, teensRun } from './brand.mjs';
const svg = (w, h, body, label) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.round(w)} ${Math.round(h)}" width="${Math.round(w)}" height="${Math.round(h)}" role="img" aria-label="${label}">${body}</svg>`;

// The sun: a plain disc with twelve rounded rays.
export const sun = (cx, cy, r, { sw = 8, cls = '', skip = [] } = {}) => {
  const rays = Array.from({ length: 12 }, (_, i) => skip.includes(i) ? '' : `<rect x="${cx - r * 0.13}" y="${cy - r * 1.62}" width="${r * 0.26}" height="${r * 0.42}" rx="${r * 0.13}" transform="rotate(${i * 30} ${cx} ${cy})" fill="#FFB02E" stroke="${K.ink}" stroke-width="${sw}"/>`).join('');
  return `<g class="${cls}"><g class="rays">${rays}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${K.yellow}" stroke="${K.ink}" stroke-width="${sw}"/></g>`;
};

// Letters bounce a little, always the same way: [up/down, tilt].
const BOUNCE = [[0, -3], [-8, 2], [4, -2], [-6, 3], [3, -3], [-5, 2], [4, -4], [-7, 3], [3, -2], [-4, 3]];
const setLetters = (run, color, first, ox = 0, oy = 0) => run.letters.map((l, i) => ({ ...l, color, ox, oy: oy + BOUNCE[first + i][0], rot: BOUNCE[first + i][1], cx: l.x + l.w / 2, cy: -54 }));
export const glyph = (l, attr, cls = '') => `<g transform="translate(${l.ox} ${l.oy})"><path class="${cls}" d="${l.d}" transform="rotate(${l.rot} ${l.cx} ${l.cy})" ${attr}/></g>`;
const flat = (ls, one) => ls.map((l) => glyph(l, `fill="${one || l.color}"`)).join('');
const edge = (color, w) => `fill="${color}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"`;
const layer = (ls, attr) => ls.map((l) => glyph(l, attr)).join('');
// Die-cut sticker look: hard ink shadow, ink line, white edge, coloured letters.
export const sticker = (ls) => `<g transform="translate(7 9)">${layer(ls, edge(K.ink, 54))}</g>${layer(ls, edge(K.ink, 54))}${layer(ls, edge('#fff', 34))}${flat(ls)}`;

const whole = kidsRun('summercamp', 200, 0, 1);
export const lineLetters = setLetters({ letters: whole.letters }, K.coral, 0).map((l, i) => ({ ...l, color: i < 6 ? K.coral : K.grass }));
const W = whole.width;
const S1 = kidsRun('summer', 200, 0, 1), S2 = kidsRun('camp', 240, 0, 1);
export const stackLetters = [...setLetters(S1, K.coral, 0, 60, 0), ...setLetters(S2, K.grass, 6, 60 + (S1.width - S2.width) / 2, 186)];
export const STACK = { w: S1.width + 120, h: 620, sun: [S1.width / 2 + 60, 215, 118], y: 352 };
const stacked = `${sun(...STACK.sun, { skip: [5, 6, 7] })}<g transform="translate(0 ${STACK.y})">${sticker(stackLetters)}</g>`;
const y2 = kidsRun('year 2', 78, 0, 1), pw = y2.width + 80;
export const pill = `<rect x="6" y="8" width="${pw}" height="96" rx="48" fill="${K.ink}"/><rect width="${pw}" height="96" rx="48" fill="${K.yellow}" stroke="${K.ink}" stroke-width="8"/><path transform="translate(40 70)" d="${y2.letters.map((l) => l.d).join('')}" fill="${K.ink}"/>`;
export const PILL_W = pw;
const icon = (r) => svg(512, 512, `<defs><clipPath id="c"><rect width="512" height="512" rx="${r}"/></clipPath></defs><g clip-path="url(#c)"><rect width="512" height="512" fill="${K.sky}"/>${sun(256, 236, 98, { sw: 12 })}<path d="M-20 350 C90 262 220 270 330 340 S500 350 540 310 V540 H-20Z" fill="${K.grass}" stroke="${K.ink}" stroke-width="12"/><path d="M-20 440 C120 372 300 384 540 446 V540 H-20Z" fill="${K.green}" stroke="${K.ink}" stroke-width="12"/><path d="M256 306 L366 456 H146Z" fill="${K.coral}" stroke="${K.ink}" stroke-width="12" stroke-linejoin="round"/><path d="M256 356 L298 456 H214Z" fill="${K.ink}"/></g>`, 'Summercamp');

export const kids = {
  'summercamp-wordmark': svg(W + 60, 230, `<g transform="translate(30 150)">${flat(lineLetters)}</g>`, 'Summercamp'),
  'summercamp-wordmark-ink': svg(W + 60, 230, `<g transform="translate(30 150)">${flat(lineLetters, K.ink)}</g>`, 'Summercamp'),
  'summercamp-wordmark-white': svg(W + 60, 230, `<g transform="translate(30 150)">${flat(lineLetters, '#fff')}</g>`, 'Summercamp'),
  'summercamp-sticker': svg(W + 100, 270, `<g transform="translate(46 170)">${sticker(lineLetters)}</g>`, 'Summercamp'),
  'summercamp-stacked': svg(STACK.w, STACK.h + 20, stacked, 'Summercamp'),
  'summercamp-year-2': svg(STACK.w, 750, `${stacked}<g transform="translate(${STACK.w / 2 - pw / 2} 622) rotate(-3 ${pw / 2} 48)">${pill}</g>`, 'Summercamp Year 2'),
  'summercamp-icon': icon(116), 'summercamp-icon-square': icon(0),
};

// ---- Teens
const A = teensRun('SUMMERCAMP', 100, 0, 1), B = teensRun('TEENS', 100, 0, 1), kB = A.width / B.width;
const path = (r, x, y, f, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="${r.letters.map((l) => l.d).join('')}" fill="${f}"/>`;
const strip = (x, y, w, h, one) => TRACKS.map((t, i) => `<rect x="${x + i * w / 4}" y="${y}" width="${w / 4 + 0.5}" height="${h}" fill="${one || t.color}"/>`).join('');
const horiz = (base, dot, end) => svg(A.width + B.width + 170, 160, path(A, 30, 117, base) + `<circle cx="${A.width + 80}" cy="81" r="21" fill="${dot}"/>` + path(B, A.width + 130, 117, end), 'Summercamp Teens');
const stack = (base, end, one) => svg(A.width + 60, 200 + 74 * kB, path(A, 30, 104, base) + strip(30, 130, A.width, 20, one) + path(B, 30, 174 + 72 * kB, end, kB), 'Summercamp Teens');
const S = teensRun('S', 330, 0, 0);
const tIcon = (r) => svg(512, 512, `<defs><clipPath id="c"><rect width="512" height="512" rx="${r}"/></clipPath></defs><g clip-path="url(#c)"><rect width="512" height="512" fill="${T.night}"/>${path(S, 256 - S.width / 2 - 34, 334, T.paper)}<circle cx="${256 + S.width / 2 + 24}" cy="298" r="36" fill="${T.lime}"/>${strip(0, 440, 512, 72)}</g>`, 'Summercamp Teens');
export const teens = {
  'teens-horizontal-on-dark': horiz(T.paper, T.lime, T.lime), 'teens-horizontal-on-light': horiz(T.night, '#6F8F00', T.night),
  'teens-horizontal-white': horiz('#fff', '#fff', '#fff'), 'teens-horizontal-black': horiz(T.night, T.night, T.night),
  'teens-stacked-on-dark': stack(T.paper, T.lime), 'teens-stacked-on-light': stack(T.night, T.night), 'teens-stacked-white': stack('#fff', '#fff', '#fff'),
  'teens-icon': tIcon(116), 'teens-icon-square': tIcon(0),
};
for (const t of TRACKS) {
  const r = teensRun(t.line, 150, 0, 1), s = teensRun('SUMMERCAMP TEENS', 38, 0, 3), w = Math.max(r.width, s.width) + 60;
  teens[`track-${t.id}`] = svg(w, 260, path(r, 30, 140, t.color) + `<rect x="30" y="176" width="${w - 60}" height="8" fill="${t.color}"/>` + path(s, 30, 232, T.paper), `${t.line} Summercamp Teens`);
}
