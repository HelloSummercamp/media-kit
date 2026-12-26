// Moving teens pieces: every teens post as a story with its chat popping in, and the same scenes without words. The logo animation is in teens3d/.
// People and stickers move at 8 pictures a second, like stop motion. Words pop in smoothly.
import { teensPosts, teensHtml } from '../teens.mjs';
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

export const pieces = {};
for (const p of teensPosts) {
  const last = Math.max(...[...p.body().matchAll(/data-t="([\d.]+)"/g)].map((m) => +m[1]));
  pieces[p.n] = { W: 1080, H: 1920, fps: 30, dur: Math.ceil((last + 3) * 2) / 2, html: () => clip(p, true), out: p.n, dirOut: 'with-words' };
  if (!p.n.includes('questions')) pieces[`scene-${p.n.slice(9)}`] = { W: 1080, H: 1920, fps: 30, dur: 4, html: () => clip(p, false), out: `teens-${p.n.slice(9)}`, dirOut: 'scenes' };
}
