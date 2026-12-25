// The 8-second Summercamp logo intro. Builds a page whose seek(t) draws any moment, so every render is identical.
// 120 bpm: a beat every 0.5 s. Hits: 0.5 splash, 1.0 hills, 2.0-3.25 kids, 3.5 "summer", 4.5 "camp" slam, 6.0 "year 2", 7.5 final.
import { K, KIT } from '../brand.mjs';
import { sun, stackLetters, STACK, pill, PILL_W } from '../logos.mjs';

export const SIZES = {
  wide: { W: 1920, H: 1080, logo: { s: 1.14, y: 70 }, ground: 1060, hillH: 330, kids: [[112, 455, 'point'], [292, 540, 'wave'], [468, 385, 'jump'], [1810, 455, 'thumbs-up'], [1636, 560, 'cheer'], [1452, 470, 'flag']], pillY: 850, bus: 300, splash: [960, 620] },
  story: { W: 1080, H: 1920, logo: { s: 1.24, y: 215 }, ground: 1730, hillH: 620, kids: [[215, 530, 'wave'], [540, 545, 'cheer'], [875, 540, 'flag'], [120, 455, 'point', 90], [540, 400, 'jump', 110], [965, 465, 'thumbs-up', 90]], pillY: 1085, bus: 330, splash: [540, 1050] },
};

export function introHtml(name) {
  const Z = SIZES[name], { W, H } = Z, img = (p) => `file://${KIT}05-stickers/${p}.png`;
  const layers = [['ink2', K.ink, 54], ['ink', K.ink, 54], ['white', '#fff', 34], ['top', null, 0]].map(([n, c, w]) => `<g class="lay" ${n === 'ink2' ? 'transform="translate(7 9)"' : ''}>${stackLetters.map((l, i) => `<path data-i="${i}" d="${l.d}" ${c ? `fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"` : `fill="${l.color}"`}/>`).join('')}</g>`).join('');
  const hill = (id, y, c, amp) => `<svg id="${id}" class="abs" width="${W + 200}" height="${H}" style="left:-100px;top:0;overflow:visible"><path d="M-10 ${y + amp} C${W * 0.18} ${y - amp} ${W * 0.34} ${y - amp * 0.7} ${W * 0.55} ${y + amp * 0.5} S${W * 0.9} ${y - amp} ${W + 210} ${y + amp * 0.2} V${H + 400} H-10Z" fill="${c}" stroke="${K.ink}" stroke-width="9"/>${[1, 2, 3].map((k) => `<path d="M${W * 0.02} ${y + amp + k * 46} C${W * 0.2} ${y - amp * 0.8 + k * 50} ${W * 0.36} ${y - amp * 0.5 + k * 50} ${W * 0.55} ${y + amp * 0.6 + k * 48} S${W * 0.9} ${y - amp * 0.7 + k * 52} ${W + 200} ${y + amp * 0.4 + k * 48}" fill="none" stroke="${K.ink}" stroke-width="5" opacity=".28" stroke-linecap="round"/>`).join('')}</svg>`;
  const flagC = [K.coral, K.yellow, '#fff', K.grass, K.purple], n = Math.round(W / 105);
  const bunting = `<svg id="bunting" class="abs" width="${W}" height="260" style="left:0;top:0;overflow:visible"><path d="M-20 -6 Q${W / 2} 190 ${W + 20} -6" fill="none" stroke="${K.ink}" stroke-width="7"/>${Array.from({ length: n }, (_, i) => { const t = (i + 0.5) / n, x = -20 + (W + 40) * t, y = -6 + 392 * t * (1 - t), r = (Math.atan((392 * (1 - 2 * t)) / (W + 40)) * 180) / Math.PI; return `<g transform="translate(${x} ${y}) rotate(${r})"><path class="flag" d="M-36 0H36L0 76Z" fill="${flagC[i % 5]}" stroke="${K.ink}" stroke-width="7" stroke-linejoin="round"/></g>`; }).join('')}</svg>`;
  const cloud = `<path d="M30 120C-14 120-6 60 40 64 44 6 124-6 146 44 188 14 252 48 224 92 262 92 256 122 226 120Z" fill="#fff" stroke="${K.ink}" stroke-width="8" stroke-linejoin="round"/>`;
  const extras = ['kids/kite', 'kids/megaphone', 'kids/gift', 'kids/lantern', 'kids/backpack', 'kids/whistle', 'kids/water-balloon', 'kids/bible'];
  const tents = name === 'wide' ? [[330, 0.52, 230], [1590, 0.5, 250]] : [[200, 0.6, 250], [880, 0.58, 270]];
  return `<!doctype html><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}html,body{width:${W}px;height:${H}px;overflow:hidden;background:${K.cream}}
.abs{position:absolute}img{display:block}#cam{position:absolute;inset:0;transform-origin:50% 45%}#world{position:absolute;inset:0}
.o{position:absolute;left:0;top:0;will-change:transform}.o>img{position:absolute}</style>
<div id="cam"><div id="world">
<canvas id="bg" class="abs" width="${W}" height="${H}"></canvas>
${[0, 1, 2, 3].map((i) => `<svg class="abs cloud" width="260" height="130" style="left:0;top:0;overflow:visible" data-i="${i}">${cloud}</svg>`).join('')}
<svg id="sun" class="abs" width="500" height="500" viewBox="-250 -250 500 500" style="left:0;top:0;overflow:visible">${sun(0, 0, 118, { sw: 8 })}</svg>
${hill('h1', Z.ground - Z.hillH, '#5CC48B', 70)}
${tents.map(([x, , w], i) => `<div class="o tent" data-i="${i}"><img src="${img('kids/tent')}" style="width:${w}px;left:${-w / 2}px;bottom:0"></div>`).join('')}
<div class="o" id="bus"><img src="${img('kids/bus')}" style="width:${Z.bus * 1.7}px;left:${-Z.bus * 0.85}px;bottom:0"></div>
${hill('h2', Z.ground - Z.hillH * 0.42, K.grass, 46)}
${bunting}
<canvas id="burst" class="abs" width="${W}" height="${H}"></canvas>
${extras.map((e, i) => `<div class="o extra" data-i="${i}"><img src="${img(e)}" style="height:${name === 'wide' ? 170 : 190}px;transform:translate(-50%,-50%)"></div>`).join('')}
<svg id="logo" class="abs" width="${STACK.w}" height="${STACK.h}" viewBox="0 0 ${STACK.w} ${STACK.h}" style="left:0;top:0;overflow:visible;transform-origin:0 0"><g transform="translate(0 ${STACK.y})">${layers}</g></svg>
${Z.kids.map(([, h, n2], i) => `<div class="o kid" data-i="${i}"><img src="${img(`kids-characters/${n2}`)}" style="height:${h}px;bottom:0;transform:translateX(-50%)"></div>`).join('')}
<svg id="pill" class="abs" width="${PILL_W}" height="104" viewBox="0 0 ${PILL_W} 104" style="left:0;top:0;overflow:visible">${pill}</svg>
</div></div>
<canvas id="fx" class="abs" width="${W}" height="${H}"></canvas>
<div class="o" id="drop"><img src="${img('kids/water-balloon')}" style="height:300px;transform:translate(-50%,-50%)"></div>
<script>
const W=${W},H=${H},Z=${JSON.stringify(Z)},ST=${JSON.stringify(STACK)},LET=${JSON.stringify(stackLetters.map(({ ox, oy, rot, cx, cy }) => ({ ox, oy, rot, cx, cy })))},TENT=${JSON.stringify(tents)},PW=${PILL_W},INK='${K.ink}';
const COL=['${K.coral}','${K.yellow}','${K.grass}','#fff','${K.purple}','#FF8FB1'];
const $=(s)=>document.querySelector(s),$$=(s)=>[...document.querySelectorAll(s)];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),p=(t,a,d)=>cl((t-a)/d),lerp=(a,b,k)=>a+(b-a)*k;
const outC=(x)=>1-Math.pow(1-x,3),inC=(x)=>x*x*x,ioC=(x)=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
// Damped spring from 0 to 1, starting at time a. f = wobble speed, z = how quickly it settles.
const spring=(t,a,f=2.6,z=5.5)=>t<=a?0:1-Math.exp(-z*(t-a))*Math.cos(2*Math.PI*f*(t-a));
let sd=1;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,reseed=(s)=>{sd=s};
const set=(e,x,y,r=0,sx=1,sy=sx,o=1)=>{e.style.transform='translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+sx+','+sy+')';e.style.opacity=o;e.style.visibility=(o<=0||sx<=0.001)?'hidden':'visible'};
const LS=Z.logo.s,LX=(W-ST.w*LS)/2,LY=Z.logo.y,CX=W/2,CY=LY+380*LS;
const SUNX=LX+ST.sun[0]*LS,SUNY=LY+ST.sun[1]*LS;
// Paint splat: a lumpy blob with an ink line, like the cartoon art.
function splat(c,x,y,r,col,seed,lw=12){reseed(seed);const n=26,pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,k=i%2?0.80+R()*.10:1.02+R()*.26;pts.push([x+Math.cos(a)*r*k,y+Math.sin(a)*r*k])}
 c.beginPath();for(let i=0;i<n;i++){const [ax,ay]=pts[i],[bx,by]=pts[(i+1)%n],mx=(ax+bx)/2,my=(ay+by)/2;i?c.quadraticCurveTo(ax,ay,mx,my):c.moveTo(mx,my)}c.quadraticCurveTo(...pts[0],(pts[0][0]+pts[1][0])/2,(pts[0][1]+pts[1][1])/2);c.closePath();c.fillStyle=col;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.lineJoin='round';c.stroke()}}
function drops(c,t,t0,x,y,n,seed,v,g,cols,size=26,life=1.3){const q=t-t0;if(q<0||q>life)return;reseed(seed);for(let i=0;i<n;i++){const a=R()*Math.PI*2,s=v*(.35+R()*.75),z=size*(.4+R()*.8),col=cols[i%cols.length];const r0=size*2.6,px=x+Math.cos(a)*(r0+s*q),py=y+Math.sin(a)*(r0+s*q)-v*.25*q+.5*g*q*q,k=1-p(q,life*.6,life*.4);if(k<=0)continue;const vx=Math.cos(a)*s,vy=Math.sin(a)*s-v*.25+g*q;c.save();c.translate(px,py);c.rotate(Math.atan2(vy,vx));c.scale(1.35*k,k);c.beginPath();c.arc(0,0,z,0,7);c.fillStyle=col;c.fill();c.lineWidth=6;c.strokeStyle=INK;c.stroke();c.restore()}}
function confetti(c,t,t0,x,y,n,seed,ang,spread,v,life=3.4){const q=t-t0;if(q<0||q>life)return;reseed(seed);for(let i=0;i<n;i++){const a=ang+(R()-.5)*spread,s=v*(.35+R()*.8),col=COL[i%COL.length],w=16+R()*16,ph=R()*6,sp=4+R()*8,sh=i%3,D=2.1;const f=(1-Math.exp(-D*q))/D,px=x+Math.cos(a)*s*f+Math.sin(q*3+ph)*22,py=y+Math.sin(a)*s*f+240*q*q/(1+.45*q);if(py>H+60)continue;c.save();c.translate(px,py);c.rotate(ph+q*sp*.6);c.scale(1,Math.cos(q*sp+ph)*.85+.15);c.fillStyle=col;c.strokeStyle=INK;c.lineWidth=3;c.beginPath();if(sh==0)c.rect(-w/2,-w/4,w,w/2);else if(sh==1)c.arc(0,0,w*.36,0,7);else{c.moveTo(-w*.45,w*.35);c.lineTo(0,-w*.45);c.lineTo(w*.45,w*.35);c.closePath()}c.fill();c.stroke();c.restore()}}
function rays(c,x,y,rot,col,n,o){c.save();c.globalAlpha=o;c.translate(x,y);c.rotate(rot);c.fillStyle=col;const r=Math.hypot(W,H);for(let i=0;i<n;i++){const a=i/n*Math.PI*2;c.beginPath();c.moveTo(0,0);c.arc(0,0,r,a,a+Math.PI/n);c.closePath();c.fill()}c.restore()}
const bg=$('#bg').getContext('2d'),fx=$('#fx').getContext('2d'),bu=$('#burst').getContext('2d');
window.seek=(t)=>{
 const pulse=t>5?Math.pow(1-((t/0.5)%1),3)*(t<7.95?1:0):0;               // little kick on every beat once the logo is in
 // camera: gentle push, plus a shake on the two big hits
 const shake=(a,m)=>t<a?0:m*Math.exp(-7*(t-a)),sh=shake(.5,26)+shake(4.5,34)+shake(6,12)+shake(7.5,10);
 const zoom=lerp(1.07,1,ioC(p(t,1,3.4)))+.05*Math.exp(-6*Math.max(0,t-4.5))*(t>4.5)+.02*Math.exp(-7*Math.max(0,t-7.5))*(t>7.5)+sh*2.3/Math.min(W,H);   // zoom covers the shake, so the edges never show
 $('#cam').style.transform='translate('+Math.sin(t*83)*sh+'px,'+Math.cos(t*71)*sh+'px) scale('+zoom+')';
 $('#world').style.opacity=t>.62?1:0;
 // sky
 bg.fillStyle='${K.sky}';bg.fillRect(0,0,W,H);rays(bg,CX,CY,t*.12,'#fff',14,.16+.2*Math.exp(-3*Math.max(0,t-4.5))*(t>4.5)+.05*pulse);
 // clouds
 $$('.cloud').forEach((e,i)=>{const X=[.04,.76,.30,(H>W?.80:.87)][i]*W,Y=[.12,.09,.03,(H>W?.27:.33)][i]*H*(H>W?.8:1),s=spring(t,1.15+i*.1,2,5)*[1,.9,.62,.55][i];set(e,X+(t-4)*[14,-12,9,-8][i],Y,0,s)});
 // sun: rockets up from behind the hills, loops, lands behind the words
 {const k=outC(p(t,1.0,1.0)),land=spring(t,1.55,2.2,5),x=lerp(-W*.02+CX*.5,SUNX,k),y=lerp(Z.ground,SUNY,k)-Math.sin(k*Math.PI)*H*.12,s=LS*lerp(.55,1,cl(land,0,1.25))*(1+.07*pulse+.22*Math.exp(-6*Math.max(0,t-4.5))*(t>4.5));const e=$('#sun');e.style.clipPath=t>4.36?'inset(-200px -200px 172px -200px)':'none';e.style.transformOrigin='250px 250px';set(e,x-250,y-250,0,s);e.querySelector('.rays').setAttribute('transform','rotate('+(t<2.2?lerp(-420,0,outC(p(t,1,1.2))):(t-2.2)*16)+')')}
 // hills, tents
 $('#h1').style.transform='translateY('+(1-spring(t,.9,1.9,5))*Z.hillH*1.6+'px)';$('#h2').style.transform='translateY('+(1-spring(t,1.02,1.9,5))*Z.hillH*1.4+'px)';
 $$('.tent').forEach((e,i)=>{const s=spring(t,1.35+i*.15,3,6);set(e,TENT[i][0],Z.ground-Z.hillH*TENT[i][1]-(H>W?70:30),(1-s)*10,cl(s,0,2)*(2-cl(s,.6,1.4)),s)});
 // bus drives through, bouncing
 {const k=p(t,1.5,1.35),x=lerp(-420,W+460,k<.5?.5*Math.pow(k*2,.8):1-.5*Math.pow((1-k)*2,.8)),b=Math.abs(Math.sin(t*15));set($('#bus'),x,Z.ground-Z.hillH*.40-b*20,Math.sin(t*15)*2.5,1+.03*b,1-.04*b,k>0&&k<1?1:0)}
 // bunting falls in and swings
 {const s=spring(t,4.95,1.7,3.6);$('#bunting').style.transform='translateY('+(-320*(1-s))+'px)';$$('.flag').forEach((f,i)=>f.setAttribute('transform','rotate('+(Math.sin(t*5+i*.7)*(5+22*Math.exp(-2.5*Math.max(0,t-4.95))))+')'))}
 // kids pop up on the half-beats, then jump
 $$('.kid').forEach((e,i)=>{const [x,h,,dy=0]=Z.kids[i],a=2+i*.25,s=spring(t,a,2.2,7);let y=Z.ground+dy+(1-s)*(h+Z.hillH);
  const hop=(t0,hgt,d)=>{const q=(t-t0)/d;return q>0&&q<1?4*q*(1-q)*hgt:0},ord=[0,1,2,5,4,3][i];
  let up=hop(4.5,120,.45)+hop(5+ord*.11,130,.45)+hop(6,90,.42)+hop(6.5+(i%2)*.25,60,.25)+hop(7+(i%2)*.25,60,.25)+hop(7.5,130,.38);
  const land=[4.95,5.45+ord*.11,6.42].reduce((m,q)=>m+(t>q?Math.exp(-12*(t-q))*Math.sin((t-q)*34):0),0),st=1+.10*(s-1)*4*(t<a+.5?1:0);
  const sq=1-.09*land+(up>0?.04:0);set(e,x,y-up,Math.sin(t*4+i*1.3)*1.6,(2-sq)*1/cl(st,.8,1.25),sq*cl(st,.8,1.25),t>a?1:0)});
 // letters: "summer" drops in one by one, "camp" slams together
 const lg=$('#logo');lg.style.transform='translate('+(LX+ST.w*LS*(1-(1+.018*pulse))/2)+'px,'+LY+'px) scale('+LS*(1+.018*pulse)+')';
 LET.forEach((l,i)=>{const su=i<6,a=su?3.5+i*.125:4.36+(i-6)*.035;let dy,rot,sx=1,sy=1,vis=t>a;
  if(su){const q=(t-a)/.22,s=spring(t,a+.2,3.4,7.5);dy=q<1?-900*(1-inC(cl(q))):0;const w=t>a+.2?1-s:0;sy=1-.42*w*1;sx=1+.34*w;rot=q<1?(i%2?26:-26)*(1-cl(q)):w*8*(i%2?1:-1)}
  else{const q=cl((t-a)/.14),s=spring(t,4.5,3,6.5);const k=t<4.5?lerp(2.7,1,inC(q)):1+.35*(1-s);sx=sy=k;dy=0;rot=t<4.5?(1-q)*(i%2?20:-20):0}
  const wv=(t0)=>{const q=(t-t0-i*.05)/.34;return q>0&&q<1?Math.sin(q*Math.PI):0},w=wv(5.35)+wv(6.98);dy-=w*46;const g=1+.07*w;
  const by=l.cy+(su?54:0);
  const tr='translate('+l.ox+' '+(l.oy+dy)+') translate('+l.cx+' '+by+') scale('+sx*g+' '+sy*g+') translate('+(-l.cx)+' '+(-by)+') rotate('+(l.rot+rot)+' '+l.cx+' '+l.cy+')';
  $$('[data-i="'+i+'"]').filter(e=>e.tagName=='path').forEach(e=>{e.setAttribute('transform',tr);e.style.visibility=vis?'visible':'hidden'})});
 // stickers fly out on the slam and circle away
 $$('.extra').forEach((e,i)=>{const q=t-4.5,k=outC(p(t,4.5,.7)),a=i/8*Math.PI*2+.3+q*.9,rx=lerp(0,W*(H>W?.62:.56),k)+Math.max(0,q-1)*W*.5,ry=lerp(0,H*(H>W?.34:.52),k)+Math.max(0,q-1)*H*.3,o=q>0&&q<2?1:0;set(e,CX+Math.cos(a)*rx,CY+Math.sin(a)*ry,q*160*(i%2?1:-1),lerp(.3,1.1,k),undefined,o)});
 // comic burst behind the logo on the slam
 bu.clearRect(0,0,W,H);if(t>4.5&&t<5.3){const k=outC(p(t,4.5,.3))*(1-inC(p(t,4.9,.38)));splat(bu,CX,CY+40,(H>W?620:640)*k+1,'${K.yellow}',77,12);splat(bu,CX,CY+40,(H>W?500:520)*k+1,'#fff',91,0)}
 // year 2 stamp
 {const e=$('#pill'),s=spring(t,6.0,3,6.5),q=p(t,5.84,.16),k=t<6?lerp(2.4,1,inC(q)):1+.3*(1-s);e.style.transformOrigin='50% 50%';const ps=(H>W?1.75:1.35);set(e,CX-PW/2,Z.pillY-52,-3+(t<6?-24*(1-q):7*(1-s)),k*ps*(1+.03*pulse),undefined,t>5.84?1:0)}
 // front effects
 fx.clearRect(0,0,W,H);const [sx,sy]=Z.splash;
 if(t>=.5&&t<1.25){const big=Math.hypot(W,H)*.92,cs=['${K.coral}','${K.yellow}','${K.grass}','${K.sky}'];
  // rings of paint, then a hole opens onto the scene
  cs.forEach((c,i)=>{const k=outC(p(t,.5+i*.055,.5));if(k>0)splat(fx,sx,sy,big*k*(1-i*.02),c,11+i*7,14)});
  const h=ioC(p(t,.78,.42));if(h>0){fx.save();fx.globalCompositeOperation='destination-out';splat(fx,sx,sy,big*1.15*h,'#000',53,0);fx.restore()}}
 drops(fx,t,.5,sx,sy,46,5,W>H?1700:1800,2600,['${K.sky}','#9AD0FA','#fff','${K.coral}','${K.yellow}'],30,1.25);
 // dust of confetti behind the bus, pops for each kid, then the cannons
 for(let i=0;i<5;i++)confetti(fx,t,1.75+i*.17,W*(.1+i*.2),Z.ground-Z.hillH*.55,12,300+i,-Math.PI/2,1.6,900,2);
 Z.kids.forEach(([x,h],i)=>drops(fx,t,2.06+i*.25,x,Z.ground-h*.35,9,60+i,820,1900,COL,15,.6));
 LET.slice(0,6).forEach((l,i)=>drops(bu,t,3.7+i*.125,LX+(l.ox+l.cx)*LS,LY+(ST.y+10)*LS,8,90+i,760,1700,['${K.coral}','${K.yellow}','#fff'],14,.5));
 confetti(fx,t,4.5,-10,H*.86,95,401,-Math.PI*.30,.8,H>W?3300:3000);confetti(fx,t,4.5,W+10,H*.86,95,402,-Math.PI*.70,.8,H>W?3300:3000);
 drops(bu,t,6.0,CX,Z.pillY,22,131,1250,1900,COL,20,.65);
 confetti(fx,t,7.5,CX,LY+60,46,501,-Math.PI/2,3.4,1700,2);
 for(let i=0;i<3;i++)confetti(fx,t,5.2+i*.7,W*(.2+i*.3),-60,20,600+i,Math.PI/2,3,900,3);
 // balloon drops, squashes on the floor of the frame, bursts
 {const e=$('#drop'),q=p(t,.02,.40),s=p(t,.42,.08),y=lerp(-260,sy,q*q);set(e,sx,y+s*40,Math.sin(t*26)*7*(1-s),(1+.45*s)*(1-.12*q*(1-s)),(1-.42*s)*(1+.16*q*(1-s)),t<.5?1:0)}
};
Promise.all([...document.images].map(i=>i.decode())).then(()=>{seek(0);window.ready=true;if(location.hash=='#play'){const s=performance.now();const f=()=>{seek(Math.min(8,((performance.now()-s)/1000)%9));requestAnimationFrame(f)};f()}});
</script>`;
}
