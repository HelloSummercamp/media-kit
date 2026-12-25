// Shorter pieces: the Teens logo sting and the "what's the theme?" loop. Same seek(t) idea as intro.mjs.
import { K, T, TRACKS, KIT, teensRun } from '../brand.mjs';
import { kids } from '../logos.mjs';
const A = teensRun('SUMMERCAMP', 100, 0, 1), B = teensRun('TEENS', 100, 0, 1), kB = A.width / B.width, LW = A.width, LH = 174 + 72 * kB;
const EASE = `const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),p=(t,a,d)=>cl((t-a)/d),outE=(x)=>x>=1?1:1-Math.pow(2,-10*x),inC=(x)=>x*x*x,spring=(t,a,f=2.6,z=5.5)=>t<=a?0:1-Math.exp(-z*(t-a))*Math.cos(2*Math.PI*f*(t-a));`;

// 6 s. Four words cut in with their track's photo, then the logo locks up behind a four-colour wipe.
function teensHtml(W, H) {
  const s = (W * (W > H ? 0.62 : 0.86)) / LW, v = W > H ? 'wide' : 'story', big = W > H ? 250 : 176;
  return `<!doctype html><meta charset=utf-8><style>*{margin:0}body{width:${W}px;height:${H}px;background:${T.night};overflow:hidden;position:relative}
@font-face{font-family:U;src:url(file://${KIT}03-fonts/teens/Unbounded-ExtraBold.ttf)}.a{position:absolute}.sh{left:0;top:0;width:100%;height:100%;overflow:hidden}.sh img{position:absolute;left:0;width:100%;height:auto}</style>
${TRACKS.map((t, i) => `<div class="a sh" data-i="${i}"><img src="file://${KIT}06-scenes/teens/story-9x16/${t.id}.jpg" style="${v === 'wide' ? 'top:-1750px' : 'top:0;height:100%;object-fit:cover'}"><div class="a" style="inset:0;background:linear-gradient(90deg,rgb(12 12 16/.78),rgb(12 12 16/.25))"></div><div class="a w" style="left:${W * 0.07}px;top:${v === 'wide' ? H * 0.36 : H * 0.17}px;font:${big}px/1 U;letter-spacing:-6px;color:${t.color};white-space:nowrap">${t.line}</div><div class="a b" style="left:0;bottom:0;height:22px;width:100%;background:${t.color}"></div></div>`).join('')}
<div id="end" class="a" style="inset:0;background:${T.night}"></div>${TRACKS.map((t, i) => `<div class="a wipe" data-i="${i}" style="top:0;height:100%;width:${W * 1.3}px;left:0;background:${t.color}"></div>`).join('')}
<svg id="logo" class="a" width="${LW * s}" height="${LH * s}" viewBox="0 0 ${LW} ${LH}" style="left:${(W - LW * s) / 2}px;top:${(H - LH * s) / 2 - (v === 'wide' ? 40 : 60)}px;overflow:visible"><g>${A.letters.map((l) => `<path class="l1" d="${l.d}" fill="${T.paper}"/>`).join('')}</g><g id="bar">${TRACKS.map((t, i) => `<rect class="r" x="${(i * LW) / 4}" y="26" width="${LW / 4 + 0.4}" height="20" fill="${t.color}"/>`).join('')}</g><g transform="translate(0 ${70 + 72 * kB}) scale(${kB})">${B.letters.map((l) => `<path class="l2" d="${l.d}" fill="${T.lime}"/>`).join('')}</g></svg>
<div id="url" class="a" style="left:0;right:0;text-align:center;top:${H / 2 + (LH * s) / 2 + (v === 'wide' ? 40 : 40)}px;font:${v === 'wide' ? 38 : 40}px U;color:${T.paper}">Ages 15–18 · Summer 2027</div>
<script>${EASE}const W=${W},H=${H},$$=(q)=>[...document.querySelectorAll(q)];
window.seek=(t)=>{const cut=[0,.75,1.5,2.25,3.0];
 $$('.sh').forEach((e,i)=>{const a=cut[i],k=outE(p(t,a,.35)),on=t>=a&&t<cut[i+1]+.45;e.style.visibility=on?'visible':'hidden';e.style.clipPath='polygon(0 0,'+(k*118)+'% 0,'+(k*118-14)+'% 100%,0 100%)';e.querySelector('img').style.transform='scale('+(1.14-.07*(t-a))+')';e.querySelector('.w').style.transform='translateX('+(1-outE(p(t,a+.05,.4)))*-W*.6+'px) skewX('+(1-outE(p(t,a+.05,.45)))*-18+'deg)';e.querySelector('.b').style.transform='scaleX('+p(t,a,.75)+')';e.querySelector('.b').style.transformOrigin='0 0'});
 document.querySelector('#end').style.visibility=t>3.32?'visible':'hidden';
 $$('.wipe').forEach((e,i)=>{const q=p(t,3.0+i*.07,.75),x=-W*1.55+q*q*(3-2*q)*W*2.9;e.style.transform='translateX('+x+'px) skewX(-14deg)';e.style.visibility=q>0&&q<1?'visible':'hidden'});
 $$('.l1').forEach((e,i)=>{const k=spring(t,3.62+i*.03,1.6,7);e.setAttribute('transform','translate(0 '+(1-k)*90+')');e.style.opacity=p(t,3.62+i*.03,.1)});
 $$('.r').forEach((e,i)=>{const k=outE(p(t,3.85+i*.08,.4));e.setAttribute('width',(${LW}/4+.4)*k)});
 $$('.l2').forEach((e,i)=>{const k=spring(t,4.05+i*.06,1.8,7);e.setAttribute('transform','translate(0 '+(1-k)*-70+')');e.style.opacity=p(t,4.05+i*.06,.1)});
 const u=document.querySelector('#url');u.style.opacity=p(t,4.75,.35);u.style.transform='translateY('+(1-outE(p(t,4.75,.5)))*26+'px)'};
document.fonts.load('40px U').then(()=>Promise.all([...document.images].map(i=>i.decode()))).then(()=>{seek(0);window.ready=true})</script>`;
}

// 4 s, loops perfectly: a wobbling gift with question marks, for the theme reveal countdown.
function teaseHtml() {
  const W = 1080, H = 1920, C = [K.coral, K.grass, '#fff', K.purple];
  return `<!doctype html><meta charset=utf-8><style>*{margin:0}@font-face{font-family:B;src:url(file://${KIT}03-fonts/kids/Baloo2-ExtraBold.ttf)}@font-face{font-family:G;src:url(file://${KIT}03-fonts/kids/Gaegu-Bold.ttf)}
body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:${K.yellow}}.a{position:absolute}#r{left:-700px;top:-240px;width:2480px;height:2480px;background:repeating-conic-gradient(#FFE07A 0 15deg,transparent 15deg 30deg)}
.t{font-family:B;color:#fff;-webkit-text-stroke:30px ${K.ink};paint-order:stroke fill;text-align:center;width:100%;line-height:.9}.q{font:220px B;-webkit-text-stroke:26px ${K.ink};paint-order:stroke fill;left:0;top:0}</style>
<div id="r" class="a"></div><div class="a" style="left:0;right:0;top:250px;text-align:center"><div style="display:inline-block;width:430px">${kids['summercamp-stacked'].replace(/width="\d+" height="\d+"/, 'width="430"')}</div></div>
<div class="a t" style="top:660px;font-size:176px">Year 2<br><span style="color:${K.coral}">theme?</span></div>
${Array.from({ length: 8 }, (_, i) => `<div class="a q" data-i="${i}" style="color:${C[i % 4]}">?</div>`).join('')}
<img id="g" class="a" src="file://${KIT}05-stickers/kids/gift.png" style="width:560px;left:260px;top:1090px;transform-origin:50% 95%">
<div class="a" style="left:0;right:0;top:1712px;text-align:center"><span style="font:58px G;background:#fff;border:6px solid ${K.ink};border-radius:60px;padding:14px 40px;box-shadow:6px 6px 0 ${K.ink}">Shh, it’s a surprise!</span></div>
<script>window.seek=(t)=>{const P=Math.PI*2,b=(t%1);document.querySelector('#r').style.transform='rotate('+t/4*30+'deg)';
 const j=b<.5?Math.sin(b/.5*Math.PI):0,l=b>.5?Math.exp(-(b-.5)*9)*Math.sin((b-.5)*32):0;document.querySelector('#g').style.transform='translateY('+(-90*j)+'px) rotate('+(Math.sin(t*P)*5*(b<.5?1:.3)+(b>.5?l*5:0))+'deg) scale('+(1+.09*l-.03*j)+','+(1-.12*l+.05*j)+')';
 document.querySelectorAll('.q').forEach((e,i)=>{const q=((t/2+i/8)%1),dir=i%2?1:-1,x=490+dir*(60+q*(330+(i%4)*40)),y=1230-Math.sin(q*Math.PI*.62)*(540-(i%3)*60)+q*q*420,s=Math.sin(Math.min(1,q*2.2)*Math.PI/2)*(q>.8?(1-q)/.2:1);e.style.transform='translate('+(x-60)+'px,'+(y-110)+'px) rotate('+dir*q*50+'deg) scale('+s*.8+')'})};
document.fonts.load('40px B').then(()=>document.fonts.load('40px G')).then(()=>Promise.all([...document.images].map(i=>i.decode()))).then(()=>{seek(0);window.ready=true})</script>`;
}

export const pieces = {
  'teens-wide': { W: 1920, H: 1080, dur: 6, html: () => teensHtml(1920, 1080), out: 'teens-sting-16x9', audio: 'teens.wav' },
  'teens-story': { W: 1080, H: 1920, dur: 6, html: () => teensHtml(1080, 1920), out: 'teens-sting-9x16', audio: 'teens.wav' },
  'theme-tease': { W: 1080, H: 1920, dur: 4, html: teaseHtml, out: 'theme-tease-loop-9x16', dirOut: 'loops' },
};
