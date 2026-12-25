// Every post: words here, layout below. Usage: bun posts.mjs [name-prefix ...]
// Feed 1080x1350 and story 1080x1920. All facts come from "Approved facts" in README.md.
import { writeFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import { K, T, KIT, ROOT, FONT_CSS, TRACKS } from './brand.mjs';
const f = `file://${KIT}`, track = Object.fromEntries(TRACKS.map((t) => [t.id, t.color]));

export const posts = [
  // Kids: h = headline lines, c = colour of each line, s = one sentence, qr, cta = web address
  { n: 'kids-01-were-back', g: 'kids', art: 'arrival', tag: 'Year 2', h: ['Summercamp', 'is back!'], c: ['#fff', K.yellow], size: 152, s: 'Games, songs, skits, yummy food and lots of new friends.', cta: 'hellosummercamp.com', qr: 'website' },
  { n: 'kids-02-games', g: 'kids', art: 'games', tag: 'Games', h: ['Pull harder!'], c: ['#fff'], s: 'Relays, Camp Wars and water fights.', cta: 'hellosummercamp.com', qr: 'website' },
  { n: 'kids-03-songs', g: 'kids', art: 'songs', tag: 'Songs', h: ['Sing it', 'LOUD!'], c: ['#fff', K.yellow], s: 'A live band and very loud singing.', cta: 'hellosummercamp.com', qr: 'website' },
  { n: 'kids-04-skits', g: 'kids', art: 'skits', tag: 'Skits', h: ['Showtime!'], c: [K.yellow], zoom: 1.07, s: 'Stories, stage and costumes.', cta: 'hellosummercamp.com', qr: 'website' },
  { n: 'kids-05-food', g: 'kids', art: 'food', tag: 'Food', h: ['Hot meals,', 'every day'], c: ['#fff', K.yellow], s: 'Hungry campers are happy campers after lunch.', cta: 'hellosummercamp.com', qr: 'website' },
  { n: 'kids-06-story-time', g: 'kids', art: 'story', tag: 'Story time', h: ['Gather', 'round'], c: ['#fff', K.yellow], s: 'Big stories, big questions and good friends.', cta: 'hellosummercamp.com', qr: 'website' },
  { n: 'kids-07-theme-tease', g: 'kids', art: 'mystery', tag: 'Year 2 theme', h: ['What’s in', 'the box?'], c: ['#fff', K.yellow], s: 'Shh, it’s a surprise! Last year: Superheroes.', cta: 'hellosummercamp.com', qr: 'website' },
  { n: 'kids-08-add-my-kids', g: 'kids', art: 'kites', tag: 'For parents', h: ['Be first', 'to know'], c: ['#fff', K.yellow], s: 'Add your kids now. We’ll text you the day registration opens.', cta: 'hellosummercamp.com', qr: 'add-my-kids', size: 150 },
  // Teens
  { n: 'teens-01-launch', g: 'teens', art: 'night', h: ['Build it.', 'Code it.', 'Play it.', 'Film it.'], c: TRACKS.map((t) => t.color), s: 'A six-day residential camp. Pick a track and make something real.' },
  { n: 'teens-02-hardware', g: 'teens', art: 'hardware', no: '01 / Hardware', h: ['Make it', 'move.'], c: [track.hardware], s: 'Build devices that see, listen and move. It either runs or it doesn’t.' },
  { n: 'teens-03-software', g: 'teens', art: 'software', no: '02 / Software', h: ['Ship it.'], c: [track.software], s: 'Build apps and games people actually use, with AI tools along the way.' },
  { n: 'teens-04-music', g: 'teens', art: 'music', no: '03 / Music', h: ['Play it', 'live.'], c: [track.music], s: 'Write, arrange, record and play live, with AI in the studio toolkit.' },
  { n: 'teens-05-movies', g: 'teens', art: 'movies', no: '04 / Movies', h: ['Roll', 'camera.'], c: [track.movies], s: 'Make a 3 to 5 minute short film on phones, with real actors and real locations.' },
  { n: 'teens-06-chores', g: 'teens', art: 'chores', no: 'Real life', h: ['You wash', 'up, too.'], c: [T.paper], s: 'It’s a live-in camp. Teams take turns serving meals and washing up.' },
  { n: 'teens-07-showcase', g: 'teens', art: 'showcase', no: 'Showcase day', h: ['Show your', 'family.'], c: [T.lime], s: 'The last day is a showcase: every device, app, song and film.' },
  { n: 'teens-08-tell-us', g: 'teens', art: 'night', no: '2 minutes', h: ['Help us', 'plan it.'], c: [T.coral], s: 'Tell us which track, which weeks and what works for your family. No commitment.' },
];

const css = `${FONT_CSS}body{position:relative;overflow:hidden}.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:bottom}
.kids{font-family:Nunito;color:${K.ink}}.kids h1{font:800 150px/.88 Baloo;letter-spacing:-1px;-webkit-text-stroke:26px ${K.ink};paint-order:stroke fill;text-shadow:7px 9px 0 ${K.ink}}
.tag{display:inline-block;font:700 46px/1 Gaegu;background:${K.yellow};border:5px solid ${K.ink};border-radius:60px;padding:13px 28px 15px;transform:rotate(-3deg);box-shadow:5px 5px 0 ${K.ink}}
.note{background:#fff;border:5px solid ${K.ink};border-radius:30px;padding:20px 28px;font:800 37px/1.22 Nunito;box-shadow:7px 7px 0 ${K.ink};display:inline-block}
.bar{position:absolute;left:0;right:0;background:${K.ink};color:${K.yellow};font:800 44px/1 Baloo;display:flex;align-items:center;padding:0 48px}
.qr{position:absolute;background:#fff;border-radius:22px;text-align:center}.qr img{display:block;width:100%}
.teens{font-family:Inter;color:${T.paper};background:${T.night}}.teens h1{font:800 118px/1.0 Unbounded;letter-spacing:-3px}
.pill{display:inline-block;border:2.5px solid ${T.paper};border-radius:60px;padding:12px 24px;font:600 28px/1 Inter;margin-right:12px;background:rgb(12 12 16/.45)}`;

export function html(p, story) {
  const W = 1080, H = story ? 1920 : 1350, img = `${f}06-scenes/${p.g}/${story ? 'story-9x16' : 'feed-4x5'}/${p.art}.jpg`;
  const x = 60, top = story ? 240 : 46, foot = story ? 350 : 0;
  if (p.g === 'kids') return `<!doctype html><meta charset=utf-8><style>${css}body{width:${W}px;height:${H}px}</style><body class="kids"><img class="bg" src="${img}" style="transform:scale(${p.zoom ? p.zoom + (story ? 0 : 0.1) : 1});transform-origin:50% 0">
<div style="position:absolute;left:${x}px;right:${x}px;top:${top}px"><div style="display:flex;justify-content:space-between;align-items:flex-start"><img src="${f}01-logo/kids/summercamp-stacked.svg" style="height:${story ? 215 : 170}px;margin:-12px 0 0 -14px"><span class="tag">${p.tag}</span></div>
<h1 style="font-size:${story ? p.size || 172 : 128}px;margin:${story ? 34 : 4}px 0 ${story ? 44 : 26}px 8px">${p.h.map((l, i) => `<div style="color:${p.c[i]}">${l}</div>`).join('')}</h1>${story ? `<div class="note" style="max-width:860px">${p.s}</div>` : ''}</div>
${story ? '' : `<div class="note" style="position:absolute;left:44px;bottom:118px;max-width:700px;font-size:33px;padding:16px 24px">${p.s}</div>`}
<div class="bar" style="bottom:${foot ? 0 : 0}px;height:${story ? 360 : 88}px;${story ? 'align-items:flex-start;padding-top:34px;font-size:52px' : ''}">${p.cta}</div>
<div class="qr" style="right:44px;bottom:${story ? 255 : 34}px;width:210px;padding:10px;border:5px solid ${K.ink}"><img src="${f}09-qr-codes/qr-${p.qr}.svg"></div>`;
  const shade = `linear-gradient(180deg,rgb(12 12 16/.82) 0,rgb(12 12 16/.55) ${story ? 38 : 34}%,rgb(12 12 16/0) 60%,rgb(12 12 16/.35) 74%,${T.night} 97%)`;
  return `<!doctype html><meta charset=utf-8><style>${css}body{width:${W}px;height:${H}px}</style><body class="teens"><img class="bg" src="${img}"><div style="position:absolute;inset:0;background:${shade}"></div>
<div style="position:absolute;left:${x}px;right:${x}px;top:${top + 14}px"><img src="${f}01-logo/teens/teens-horizontal-on-dark.svg" style="height:58px;margin-left:-12px">${p.no ? `<div style="font:500 30px Unbounded;color:${p.c[0]};margin-top:${story ? 60 : 34}px">${p.no}</div>` : ''}
<h1 style="font-size:${p.h.length > 2 ? (story ? 128 : 88) : story ? 138 : 116}px;margin-top:${p.no ? 16 : story ? 56 : 30}px">${p.h.map((l, i) => `<div style="color:${p.c[i] || p.c[0]}">${l}</div>`).join('')}</h1>${story ? `<p style="font:600 40px/1.35 Inter;margin-top:34px;max-width:880px">${p.s}</p>` : ''}</div>
<div style="position:absolute;left:${x}px;right:${x}px;bottom:${story ? 350 : 56}px;display:flex;justify-content:space-between;align-items:flex-end;gap:30px"><div>${story ? '' : `<p style="font:600 33px/1.35 Inter;margin-bottom:24px;max-width:700px">${p.s}</p>`}<div style="white-space:nowrap"><span class="pill">Ages 15–18</span><span class="pill">Summer 2027</span></div><div style="font:800 ${story ? 32 : 30}px Unbounded;margin-top:24px;color:${p.c[0]}">hellosummercamp.com/teens</div></div><div class="qr" style="position:static;width:190px;padding:12px;flex:none"><img src="${f}09-qr-codes/qr-teens.svg"></div></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:14px;display:flex">${TRACKS.map((t) => `<i style="flex:1;background:${t.color}"></i>`).join('')}</div>`;
}

if (import.meta.main) {
  const only = process.argv.slice(2), todo = posts.filter((p) => !only.length || only.some((o) => p.n.startsWith(o))).flatMap((p) => [[p, false], [p, true]]);
  mkdirSync(`${ROOT}out/posts`, { recursive: true });
  const b = await chromium.launch();
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let j; (j = todo.shift());) {
      const [p, story] = j, d = `${KIT}08-socials/${p.g}/${story ? 'story-9x16' : 'feed-4x5'}/`, src = `${ROOT}out/posts/${p.n}-${story ? 'story' : 'feed'}.html`;
      mkdirSync(d, { recursive: true }); writeFileSync(src, html(p, story));
      const page = await b.newPage({ viewport: { width: 1080, height: story ? 1920 : 1350 } });
      await page.goto(`file://${src}`); await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())); });
      const wide = await page.evaluate(() => [...document.querySelectorAll('h1 div,.note,p')].filter((e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().right > 1030; }).map((e) => e.textContent));
      if (wide.length) console.log('TOO WIDE', p.n, story ? 'story' : 'feed', wide);
      await page.screenshot({ path: `${d}${p.n}.jpg`, type: 'jpeg', quality: 93 }); await page.close();
    }
  }));
  await b.close(); console.log('posts done');
}
