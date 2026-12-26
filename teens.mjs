// The Teens look: cut-out people, tape, squiggles and chat bubbles. Words and layout of every teens post live here.
// posts.mjs draws them as pictures; motion/teens-clips.mjs makes them move.
// Chat lines are jokes. Facts go on tape, and come from "Approved facts" in README.md.
import { T, KIT, FONT_CSS } from './brand.mjs';
const f = `file://${KIT}`;
export const TONE = { violet: '#8D6CF5', lime: '#B4DC26', cyan: '#38B4DD', coral: '#F25C45', pink: '#F583C6', cream: '#F3E6CC' };
// Hand-drawn marks, each on a 100 x 100 square
export const SQ = {
  zig: 'M5 62 23 34 41 62 59 34 77 62 95 34', wave: 'M4 50q11-30 23 0t23 0 23 0 23 0', loop: 'M4 66C44 74 66 22 44 20S26 72 62 66 84 44 96 40',
  burst: 'M50 8V30M78 18 66 38M22 18 34 38M95 44 74 52M5 44 26 52', star: 'M50 12V88M17 31 83 69M17 69 83 31', arrow: 'M8 74C26 26 62 18 88 46M88 46 84 20M88 46 62 44',
  scribble: 'M6 40C40 20 70 20 94 30C60 36 34 44 20 56C44 48 66 48 84 56', ring: 'M52 16C20 14 10 44 22 66S70 90 84 62 74 14 38 20',
};
export const mark = (n, c, w = 10) => `<path d="${SQ[n]}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const TAPE_CLIP = 'polygon(0 4%,1.5% 0,98% 3%,100% 96%,97% 100%,2% 97%)';

// One layer. kind: bg | people | sticker | mark | bub | big | tape | logo | qr. t = when it appears in the moving version.
const L = (kind, t, pos, rot, inner, org = '50% 50%') => `<div class="L ${kind}" data-t="${t}" style="${pos};transform:rotate(${rot}deg)"><div class="i" style="transform-origin:${org}">${inner}</div></div>`;
const blob = (d, pos) => L('bg', 0, pos, 0, `<svg viewBox="0 0 100 100" style="display:block;width:100%;overflow:visible">${d}</svg>`);
const people = (n, t, pos, rot = 0) => L('people', t, pos, rot, `<img src="${f}05-stickers/teens-people/${n}.png" style="display:block;width:100%">`, '50% 100%');
const sticker = (n, t, pos, rot = 0) => L('sticker', t, pos, rot, `<img src="${f}05-stickers/teens/${n}.png" style="display:block;width:100%">`);
const sq = (n, c, t, pos, rot = 0, w = 11) => L('mark', t, pos, rot, `<svg viewBox="0 0 100 100" style="display:block;width:100%;overflow:visible">${mark(n, c, w)}</svg>`);
const bub = (text, c, side, t, pos, rot = 0, size = 50) => L('bub', t, pos, rot, `<div class="b ${side}" style="background:${c};font-size:${size}px;color:${c === T.ink ? '#fff' : T.ink}">${text}</div>`, side === 'l' ? '0 100%' : '100% 100%');
const big = (text, c, size, t, pos) => L('big', t, pos, 0, `<div class="h" style="font-size:${size}px;color:${c}">${text}</div>`, '0 100%');
const tape = (text, c, t, pos, rot = 0, size = 46) => L('tape', t, pos, rot, `<div class="t" style="background:${c};font-size:${size}px">${text}</div>`, '0 50%');
const foot = (fact, c1, c2, t, turn = 3) => tape(fact, c1, t, 'left:48px;bottom:112px', -1.5) + tape('hellosummercamp.com/teens', c2, t + 0.15, 'left:78px;bottom:34px', 1, 42) + L('qr', t + 0.3, 'right:44px;bottom:40px;width:190px', turn, `<div style="background:#fff;padding:14px;border-radius:28px"><img src="${f}09-qr-codes/qr-teens.svg" style="display:block;width:100%"></div>`);
const label = (text, c, t = 0.1) => tape(text, c, t, 'right:44px;top:44px', 1.5, 38);

export const teensPosts = [
  { n: 'teens-01-launch', bg: 'violet', ink: 0, body: () =>
    blob(`<circle cx="50" cy="50" r="46" fill="${T.lime}"/>`, 'width:1150px;left:-35px;top:480px') + label('ages 15–18', T.lime)
    + bub('plans for summer?', '#fff', 'l', 0.4, 'left:52px;top:158px') + bub('sleep', T.pink, 'r', 1.3, 'right:52px;top:212px') + big('or make<br>stuff.', '#fff', 208, 2.2, 'left:44px;top:308px')
    + sq('zig', T.coral, 2.5, 'width:210px;right:60px;top:420px') + people('jump', 2.3, 'width:890px;left:95px;top:628px') + foot('build it, code it, play it, film it', T.pink, '#fff', 3.2) },
  { n: 'teens-02-hardware', bg: 'lime', ink: 1, body: () =>
    blob(`<rect x="5" y="5" width="90" height="90" fill="${T.pink}" transform="rotate(7 50 50)"/>`, 'width:930px;left:200px;top:430px') + label('hardware', '#fff')
    + big('make it<br>move.', T.ink, 222, 0.3, 'left:44px;top:168px') + people('hardware', 1, 'width:900px;left:90px;top:560px') + sq('burst', T.ink, 2.4, 'width:170px;right:60px;top:300px', 0, 9)
    + bub('did it just…', '#fff', 'l', 1.6, 'left:640px;top:498px', -2, 46) + sticker('robot', 1.2, 'width:330px;left:400px;top:930px', -5) + bub('IT MOVED', T.violet, 'r', 2.4, 'right:40px;top:1000px', -4, 66)
    + foot('it either runs or it doesn\'t', '#fff', T.cyan, 3.2, -3) },
  { n: 'teens-03-software', bg: 'cyan', ink: 1, body: () =>
    blob(`<path d="M3 20 97 8 92 96 8 88Z" fill="${T.violet}"/>`, 'width:1070px;left:5px;top:440px') + label('software', '#fff')
    + big('ship it.', T.ink, 290, 0.3, 'left:44px;top:172px') + people('software', 0.9, 'width:940px;left:70px;top:520px') + bub('it works??', '#fff', 'l', 1.6, 'left:52px;top:470px', -2)
    + sticker('phone', 1.3, 'width:170px;right:34px;top:470px', 11) + bub('nobody touch anything', T.lime, 'r', 2.5, 'right:44px;top:1010px', 2) + foot('apps and games people actually use', T.pink, '#fff', 3.2) },
  { n: 'teens-04-music', bg: 'coral', ink: 0, body: () =>
    blob(`<circle cx="50" cy="50" r="47" fill="${T.lime}"/>`, 'width:1000px;left:90px;top:400px') + label('music', T.cyan)
    + big('play it<br>live.', T.cream, 228, 0.3, 'left:44px;top:168px') + people('music', 0.9, 'width:760px;left:190px;top:585px') + bub('one more take', '#fff', 'l', 1.6, 'left:44px;top:545px', -2)
    + sq('loop', T.violet, 1.2, 'width:200px;right:50px;top:330px') + bub('you said that 6 takes ago', T.ink, 'r', 2.6, 'right:44px;top:1008px', 2) + foot('write it, record it, play it live', T.pink, '#fff', 3.3) },
  { n: 'teens-05-movies', bg: 'pink', ink: 1, body: () =>
    blob(`<path d="M0 22 100 4V130H0Z" fill="${T.violet}"/>`, 'width:1080px;left:0;top:560px') + label('movies', '#fff')
    + big('roll<br>camera.', T.ink, 222, 0.3, 'left:44px;top:168px') + sticker('clapperboard', 0.8, 'width:230px;right:56px;top:150px', 9) + people('movies', 0.9, 'width:800px;left:150px;top:500px')
    + bub('take 1', '#fff', 'l', 1.5, 'left:52px;top:570px', -3) + bub('take 37', T.lime, 'r', 2.5, 'right:44px;top:985px', -4, 72) + foot('a 3 to 5 minute film, shot on phones', '#fff', T.cyan, 3.2, -3) },
  { n: 'teens-06-chores', bg: 'cream', ink: 1, body: () =>
    blob(`<path d="M0 30Q12 10 25 30T50 30T75 30T100 30V150H0Z" fill="${T.cyan}"/>`, 'width:1080px;left:0;top:560px') + label('real life', T.pink)
    + bub('who’s on dishes tonight?', T.lime, 'l', 0.3, 'left:52px;top:158px') + bub('<span style="letter-spacing:10px">•••</span>', T.pink, 'r', 1.1, 'right:52px;top:212px') + big('you wash<br>up, too.', T.ink, 200, 2, 'left:44px;top:305px')
    + people('chores', 2.1, 'width:880px;left:100px;top:662px') + [[60, 700, 74], [150, 640, 42], [930, 690, 64], [860, 640, 36]].map(([x, y, w], i) => L('sticker', 2.4 + i * 0.12, `left:${x}px;top:${y}px;width:${w}px`, 0, `<div class="s"><i></i></div>`)).join('')
    + foot('teams take turns. yes, really.', T.lime, '#fff', 3.2) },
  { n: 'teens-07-showcase', bg: 'lime', ink: 1, body: () =>
    blob(`<path d="M8 6 96 14 90 98 4 90Z" fill="${T.coral}"/>`, 'width:1000px;left:40px;top:470px') + label('showcase day', T.pink)
    + bub('so what did you do all week?', '#fff', 'l', 0.3, 'left:52px;top:158px') + big('this.', T.ink, 330, 1.4, 'left:40px;top:252px') + sq('arrow', T.violet, 1.8, 'width:210px;left:690px;top:320px', 20)
    + people('showcase', 1.6, 'width:760px;left:170px;top:500px') + foot('every device, app, song and film', T.cyan, '#fff', 3) },
  { n: 'teens-08-tell-us', bg: 'violet', ink: 0, body: () =>
    blob(`<circle cx="50" cy="50" r="48" fill="${T.pink}"/>`, 'width:860px;left:330px;top:470px') + label('2 minutes', T.lime)
    + big('help us<br>plan it.', '#fff', 222, 0.3, 'left:44px;top:168px') + people('sleep', 0.8, 'width:470px;right:24px;top:478px', 3) + bub('wake up. we need you', '#fff', 'l', 1.3, 'left:44px;top:610px', -1.5)
    + bub('5 more minutes', T.lime, 'r', 2.1, 'left:250px;top:750px', 2) + bub('it takes 2', '#fff', 'l', 2.9, 'left:44px;top:890px', -1.5) + foot('which track? which weeks? you tell us', T.cyan, '#fff', 3.6) },
  { n: 'teens-09-questions', bg: 'cyan', ink: 1, body: () => label('good questions', T.pink)
    + [['who’s it for?', 'l', '#fff'], ['15 to 18, done with 10th', 'r', T.lime], ['how long?', 'l', '#fff'], ['six days. you live there', 'r', T.lime], ['doing what??', 'l', '#fff'], ['robots, apps, songs or films. pick one', 'r', T.lime], ['do we have to wash up', 'l', '#fff'], ['yes', 'r', T.pink]].map(([x, s, c], i) => bub(x, c, s, 0.3 + i * 0.5, `${s === 'l' ? 'left' : 'right'}:52px;top:${160 + i * 112}px`, [-1, 1, 1, -1, -1, 1, 1, -4][i], i === 5 ? 47 : 52)).join('')
    + sticker('robot', 1.2, 'width:210px;right:60px;top:135px', 9) + foot('summer 2027', T.pink, '#fff', 4.4) },
];

const marks = (c) => { const k = Object.keys(SQ).filter((n) => !['scribble', 'ring'].includes(n)); return `<svg width="1080" height="1920" style="position:absolute;left:0;top:0">${Array.from({ length: 84 }, (_, i) => { const r = Math.floor(i / 7), q = i % 7; return `<g transform="translate(${q * 172 - 30 + (r % 2) * 86} ${r * 165 - 10}) rotate(${(i * 47) % 60 - 30} 50 50)">${mark(k[(q * 5 + r) % k.length], c, 8)}</g>`; }).join('')}</svg>`; };
// words: false keeps only the people, stickers and shapes. The layout is the same in both sizes; stories just get clear space above and below.
export function teensHtml(p, story, { words = true } = {}) {
  const skip = words ? '' : '.bub,.big,.tape,.qr,.logo{display:none}';
  return `<!doctype html><meta charset=utf-8><style>${FONT_CSS}body{width:1080px;height:${story ? 1920 : 1350}px;position:relative;overflow:hidden;background:${T[p.bg]};color:${T.ink}}
.stage{position:absolute;left:0;top:${story ? 230 : 0}px;width:1080px;height:1350px}.L{position:absolute}.h{font-family:Inter;font-weight:900;line-height:.82;letter-spacing:-.063em;word-spacing:.09em;white-space:nowrap}
.b{font-family:Inter;font-weight:700;line-height:1.12;letter-spacing:-.035em;padding:.46em .7em .54em;white-space:nowrap}.b.l{border-radius:1em 1em 1em .2em}.b.r{border-radius:1em 1em .2em 1em}
.t{font-family:Gaegu;font-weight:700;line-height:1.05;white-space:nowrap;padding:.28em .62em .38em;clip-path:${TAPE_CLIP}}.s{aspect-ratio:1;border-radius:50%;background:#fff;border:7px solid ${T.ink};position:relative}.s i{position:absolute;left:18%;top:18%;width:26%;height:26%;border-radius:50%;background:${T.cyan}}${skip}</style>
<body>${marks(TONE[p.bg])}<div class="stage">${L('logo', 0, 'left:46px;top:38px', 0, `<img src="${f}01-logo/teens/teens-on-${p.bg}.svg" style="display:block;height:76px">`, '0 50%')}${p.body()}</div>`;
}
