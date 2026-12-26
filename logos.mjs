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

// ---- Teens: "summercamp" in Unbounded Black, then t-e-e-n-s, each letter on its own shape.
const TS = 100, A = teensRun('summercamp', TS, 0, -4.5), TW = 127; // TW = tile size
const TILES = [['t', T.lime, [41, 41, 41, 41], -6], ['e', T.cyan, [63.5, 63.5, 63.5, 63.5], 5], ['e', T.coral, [63.5, 63.5, 32, 32], -3], ['n', T.violet, [32, 63.5, 63.5, 63.5], 6], ['s', T.pink, [70, 18, 70, 18], -5]];
// Rounded square with its own radius at each corner: top left, top right, bottom right, bottom left
const shape = ([a, b, c, d], s = TW) => { const k = s / TW, m = (r) => Math.min(r, TW / 2 + 6.5) * k; [a, b, c, d] = [a, b, c, d].map(m); return `M${a} 0H${s - b}A${b} ${b} 0 0 1 ${s} ${b}V${s - c}A${c} ${c} 0 0 1 ${s - c} ${s}H${d}A${d} ${d} 0 0 1 0 ${s - d}V${a}A${a} ${a} 0 0 1 ${a} 0Z`; };
const letterOf = (l, size) => { const r = teensRun(l, size, 0, 0), h = { t: 0.66, e: 0.545, n: 0.54, s: 0.545 }[l] * size; return { d: r.letters[0].d, w: r.width, h }; };
// one tile, centred on 0,0. knock = one-colour version with the letter cut out
export const tile = (i, { bg, knock } = {}) => { const [l, c, r, a] = TILES[i], g = letterOf(l, 97), fill = knock || (c === bg ? '#fff' : c), letter = `translate(${-g.w / 2} ${g.h / 2})`;
  return knock ? `<g transform="rotate(${a})"><mask id="k${i}"><path d="${shape(r)}" transform="translate(${-TW / 2} ${-TW / 2})" fill="#fff"/><path d="${g.d}" transform="${letter}" fill="#000"/></mask><rect x="-70" y="-70" width="140" height="140" fill="${fill}" mask="url(#k${i})"/></g>`
    : `<g transform="rotate(${a})"><path d="${shape(r)}" transform="translate(${-TW / 2} ${-TW / 2})" fill="${fill}"/><path d="${g.d}" transform="${letter}" fill="${T.ink}"/></g>`; };
export const TEENS = { textW: A.width, tileW: TW, step: TW - 7, w: A.width + 34 + TW + 4 * (TW - 7) + 40, h: 170, letters: A.letters };
const word = (c, x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="${A.letters.map((l) => l.d).join('')}" fill="${c}"/>`;
const tiles = (x, y, o, k = 1) => TILES.map((_, i) => `<g transform="translate(${x + k * (TW / 2 + i * TEENS.step)} ${y}) scale(${k})">${tile(i, o)}</g>`).join('');
const horiz = (c, o) => svg(TEENS.w, 170, word(c, 20, 112) + tiles(20 + A.width + 34, 85, o), 'Summercamp Teens');
const kS = A.width / (TW + 4 * TEENS.step), stack = (c, o) => svg(A.width + 50, 150 + TW * kS + 34, word(c, 25, 104) + tiles(25, 150 + (TW * kS) / 2, o, kS), 'Summercamp Teens');
const tIcon = (r) => svg(512, 512, `<defs><clipPath id="c"><rect width="512" height="512" rx="${r}"/></clipPath></defs><g clip-path="url(#c)"><rect width="512" height="512" fill="${T.violet}"/><g transform="translate(256 256) scale(2.7)">${tile(0)}</g></g>`, 'Summercamp Teens');
export const teens = {
  'teens-on-light': horiz(T.ink), 'teens-on-dark': horiz('#fff'), 'teens-black': horiz(T.ink, { knock: T.ink }), 'teens-white': horiz('#fff', { knock: '#fff' }),
  // For the brand colours: the tile that matches the background turns white
  'teens-on-violet': horiz('#fff', { bg: T.violet }), 'teens-on-coral': horiz('#fff', { bg: T.coral }), 'teens-on-lime': horiz(T.ink, { bg: T.lime }), 'teens-on-cyan': horiz(T.ink, { bg: T.cyan }), 'teens-on-pink': horiz(T.ink, { bg: T.pink }), 'teens-on-cream': horiz(T.ink),
  'teens-stacked-on-light': stack(T.ink), 'teens-stacked-on-dark': stack('#fff'), 'teens-stacked-on-violet': stack('#fff', { bg: T.violet }), 'teens-stacked-black': stack(T.ink, { knock: T.ink }), 'teens-stacked-white': stack('#fff', { knock: '#fff' }),
  'teens-icon': tIcon(116), 'teens-icon-square': tIcon(0),
};
for (const t of TRACKS) {
  const r = teensRun(t.line, 150, 0, -3), w = r.width + 110;
  teens[`track-${t.id}`] = svg(w + 20, 250, `<g transform="rotate(-2 ${w / 2} 125)"><path d="M12 26 ${w + 4} 18 ${w - 2} 226 6 218Z" fill="${t.color}"/><path transform="translate(58 172)" d="${r.letters.map((l) => l.d).join('')}" fill="${T.ink}"/></g>`, `Summercamp Teens: ${t.line}`);
}
