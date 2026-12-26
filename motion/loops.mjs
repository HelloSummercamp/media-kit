// The "what's the theme?" loop. Same seek(t) idea as intro.mjs. Teens pieces are in teens-clips.mjs.
import { K, KIT } from '../brand.mjs';
import { kids } from '../logos.mjs';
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
  'theme-tease': { W: 1080, H: 1920, dur: 4, html: teaseHtml, out: 'theme-tease-loop-9x16', dirOut: 'loops' },
};
