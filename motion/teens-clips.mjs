// Moving teens pieces: every teens post as a story with its chat popping in, the same scenes without words, and the logo sting.
// People and stickers move at 8 pictures a second, like stop motion. Words pop in smoothly.
import { T, KIT } from '../brand.mjs';
import { TEENS, tile } from '../logos.mjs';
import { mark, SQ, TONE, teensPosts, teensHtml } from '../teens.mjs';
const EASE = `const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),p=(t,a,d)=>cl((t-a)/d),outE=(x)=>x>=1?1:1-Math.pow(2,-10*x),spring=(t,a,f=2.4,z=8)=>t<=a?0:1-Math.exp(-z*(t-a))*Math.cos(2*Math.PI*f*(t-a)),wob=(t,i)=>{const s=Math.floor(t*8);return[0,1,-.6,.5,-1,.3,.9,-.4][((s*3+i*5)%8+8)%8]};`;
const READY = `Promise.all(['900 40px Inter','700 40px Inter','700 40px Gaegu'].map(x=>document.fonts.load(x))).then(()=>Promise.all([...document.images].map(i=>i.decode()))).then(()=>{seek(0);window.ready=true})`;

const clip = (post, words) => teensHtml(post, true, { words }) + `<script>${EASE}
const L=[...document.querySelectorAll('.L')].map((e,n)=>({n,k:e.classList[1],t:+e.dataset.t,i:e.querySelector('.i')})),jump=${post.n.includes('launch')},sleepy=${post.n.includes('tell-us')};
window.seek=(t)=>L.forEach(({n,k,t:a,i})=>{ if(!${words})a=-9; const s=k==='bg'||k==='logo'||k==='qr'||k==='tape'?1:0, live=k==='people'||k==='sticker'||k==='mark'||k==='bg', w=live?wob(t,n):0;
 let y=0,sc=1,r=w*(k==='sticker'?3.2:k==='mark'?4:k==='bg'?.5:.7),o=1;
 if(a>-1&&k!=='bg'&&k!=='logo'){const q=spring(t,a);o=p(t,a,.07);if(k==='people')y=(1-outE(p(t,a,.55)))*900;else if(k==='tape'){i.style.clipPath='inset(-20% '+(100-outE(p(t,a,.4))*100)+'% -20% 0)'}else sc=.35+.65*q}
 if(k==='people'){const h=Math.floor(t*8)/8;if(jump)y-=Math.abs(Math.sin(h*Math.PI))*70;else if(sleepy){r=Math.sin(h*Math.PI/2)*4;y+=0}else y-=(Math.floor(t*4)%2)*7}
 i.style.opacity=o;i.style.transform='translateY('+y+'px) rotate('+r+'deg) scale('+sc+')';});
${READY}</script>`;

// 6 s. Four tracks cut in on four colours, paper wipes across, then the letters land one by one.
const TRACK = [['build it', 'lime', T.pink, 'hardware', T.ink], ['code it', 'cyan', T.violet, 'software', T.ink], ['play it', 'coral', T.lime, 'music', T.cream], ['film it', 'pink', T.violet, 'movies', T.ink]];
function sting(W, H) {
  const wide = W > H, k = (W * (wide ? 0.72 : 0.9)) / TEENS.w, keys = Object.keys(SQ);
  // Tall version: the word on top, bigger letter tiles under it, both the same width.
  const kw = (W * 0.86) / TEENS.textW, tw = TEENS.tileW + 4 * TEENS.step, kt = (W * 0.86) / tw, cy = H / 2 - 60;
  const wordAt = wide ? `translate(${W / 2 - (TEENS.w * k) / 2 + 20 * k} ${H / 2 - 30 + 27 * k}) scale(${k})` : `translate(${W * 0.07} ${cy - 60}) scale(${kw})`;
  const tilesAt = wide ? `translate(${W / 2 - (TEENS.w * k) / 2 + (54 + TEENS.textW) * k} ${H / 2 - 30}) scale(${k})` : `translate(${W * 0.07} ${cy + 70}) scale(${kt})`;
  const bits = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 + 0.2, rx = W * (wide ? 0.42 : 0.4), ry = H * 0.36; if (!wide && Math.abs(Math.sin(a)) < 0.6) return ''; return `<svg class="bit" data-i="${i}" viewBox="0 0 100 100" style="position:absolute;overflow:visible;width:${wide ? 120 : 130}px;left:${W / 2 + Math.cos(a) * rx - 60}px;top:${H / 2 + Math.sin(a) * ry - 60}px">${mark(keys[i % 6], [T.lime, T.pink, T.cyan, T.coral, '#fff'][i % 5], 11)}</svg>`; }).join('');
  return `<!doctype html><meta charset=utf-8><style>*{margin:0}body{width:${W}px;height:${H}px;background:${T.violet};overflow:hidden;position:relative}@font-face{font-family:Inter;src:url(file://${KIT}03-fonts/teens/Inter-Variable.ttf);font-weight:100 900}@font-face{font-family:Gaegu;src:url(file://${KIT}03-fonts/kids/Gaegu-Bold.ttf);font-weight:700}
.sh{position:absolute;inset:0;overflow:hidden}.w{position:absolute;font:900 ${wide ? 262 : 270}px/.8 Inter;letter-spacing:-.063em;white-space:nowrap}.wipe{position:absolute;top:-10%;height:120%;width:${W * 1.5}px;left:0}</style>
${TRACK.map(([w, bg, c, n, ink], i) => `<div class="sh" data-i="${i}" style="background:${T[bg]}"><div style="position:absolute;${wide ? 'right:2%;top:4%;width:52%;height:110%' : 'left:4%;top:36%;width:92%;height:52%'};background:${c};transform:rotate(${i % 2 ? 5 : -5}deg)"></div>
<img class="pp" src="file://${KIT}05-stickers/teens-people/${n}.png" style="position:absolute;${wide ? `right:4%;bottom:-3%;height:96%;max-width:50%;object-fit:contain;object-position:50% 100%` : 'left:5%;width:90%;top:36%;height:56%;object-fit:contain;object-position:50% 50%'}"><div class="w" style="left:${wide ? 76 : 70}px;top:${wide ? '39%' : '18%'};color:${ink}">${w}</div></div>`).join('')}
<div id="end" class="sh" style="background:${T.violet}">${bits}<svg id="logo" width="${W}" height="${H}" style="position:absolute;inset:0"><g transform="${wordAt}">${TEENS.letters.map((l, i) => `<g class="lt" data-i="${i}"><path d="${l.d}" fill="#fff"/></g>`).join('')}</g><g transform="${tilesAt}">${[0, 1, 2, 3, 4].map((i) => `<g transform="translate(${TEENS.tileW / 2 + i * TEENS.step} 0)"><g class="tl" data-i="${i}">${tile(i, { bg: T.violet })}</g></g>`).join('')}</g></svg>
<div id="url" style="position:absolute;left:0;right:0;top:${H / 2 + (wide ? 150 : 190)}px;text-align:center"><span style="display:inline-block;font:700 ${wide ? 60 : 58}px/1.05 Gaegu;color:${T.ink};background:${T.lime};padding:16px 38px 22px;transform:rotate(-1.5deg);clip-path:polygon(0 4%,1.5% 0,98% 3%,100% 96%,97% 100%,2% 97%)">hellosummercamp.com/teens</span></div></div>
${[T.lime, T.cyan, T.coral, T.pink].map((c, i) => `<div class="wipe" data-i="${i}" style="background:${c}"></div>`).join('')}
<script>${EASE}const A=(s)=>[...document.querySelectorAll(s)];
window.seek=(t)=>{
 A('.sh[data-i]').forEach((e,i)=>{const a=i*.75;e.style.display=t>=a&&t<3.5?'block':'none';const q=spring(t,a-.02,2.6,9);e.querySelector('.w').style.transform='scale('+(.6+.4*q)+') rotate('+(-3+wob(t,i)*.6)+'deg)';e.querySelector('.w').style.transformOrigin='0 100%';e.querySelector('.pp').style.transform='translateY('+(1-outE(p(t,a,.35)))*300+'px) rotate('+wob(t,i+2)*1.3+'deg)'});
 A('.wipe').forEach((e,i)=>{const q=p(t,2.98+i*.09,.62),x=q*q*(3-2*q);e.style.transform='translateX('+(-1.75+3.1*x)*${W}+'px) skewX(-14deg)'});
 document.querySelector('#end').style.display=t>=3.42?'block':'none';
 A('.lt').forEach((e,i)=>{const q=spring(t,3.65+i*.028,2.1,8);e.setAttribute('transform','translate(0 '+(1-q)*160+')');e.style.opacity=p(t,3.65+i*.028,.05)});
 A('.tl').forEach((e,i)=>{const a=4.05+i*.06,q=spring(t,a,2.3,6);e.setAttribute('transform','translate(0 '+(1-q)*-60+') rotate('+(1-q)*-50+') scale('+Math.max(0,q)+')');e.style.opacity=p(t,a,.04)});
 A('.bit').forEach((e,i)=>{const q=spring(t,4.32+(i%5)*.05,2,7);e.style.opacity=p(t,4.32+(i%5)*.05,.05);e.style.transform='scale('+q+') rotate('+wob(t,i)*7+'deg)'});
 const u=document.querySelector('#url');u.style.opacity=p(t,4.75,.05);u.style.transform='scale('+(.5+.5*spring(t,4.75))+')'};
${READY}</script>`;
}

export const pieces = {
  'teens-wide': { W: 1920, H: 1080, dur: 6, html: () => sting(1920, 1080), out: 'teens-sting-16x9', audio: 'teens.wav' },
  'teens-story': { W: 1080, H: 1920, dur: 6, html: () => sting(1080, 1920), out: 'teens-sting-9x16', audio: 'teens.wav' },
};
for (const p of teensPosts) {
  const last = Math.max(...[...p.body().matchAll(/data-t="([\d.]+)"/g)].map((m) => +m[1]));
  pieces[p.n] = { W: 1080, H: 1920, fps: 30, dur: Math.ceil((last + 3) * 2) / 2, html: () => clip(p, true), out: p.n, dirOut: 'with-words' };
  if (!p.n.includes('questions')) pieces[`scene-${p.n.slice(9)}`] = { W: 1080, H: 1920, fps: 30, dur: 4, html: () => clip(p, false), out: `teens-${p.n.slice(9)}`, dirOut: 'scenes' };
}
