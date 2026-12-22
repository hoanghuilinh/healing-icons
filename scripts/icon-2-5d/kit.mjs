// Bộ công cụ vẽ icon 2.5D bằng công thức ngắn, cùng chất với bộ đang có:
// ánh sáng từ trên bên trái, chuyển sắc đậm dần xuống dưới bên phải, mép trong vát sáng / tối, không viền, không bóng ngoài.
//   make(k => { k.S(rr(3, 3, 18, 18, 5), "red") })   trả về chuỗi SVG khung 24 x 24
// Trong công thức, k có:
//   S khối đặc, T ống tròn, U nhiều phần nhập làm một (bàn tay, mây), ball quả cầu, gloss vệt bóng, shade bóng đổ lên hình khác,
//   inside vẽ trong lòng một hình, p tô thường, line nét thường, lin / rad chuyển sắc, round sắc độ cầu phủ lên hoạ tiết,
//   base mượn icon có sẵn trong icons-2-5d/, badge huy hiệu góc (plus, check, minus, xmark, alert, heart, star, clock).
import { readFileSync } from "node:fs";
import path from "node:path";

const SRC = path.resolve(import.meta.dirname, "../../icons-2-5d");
const f=n=>String(+(+n).toFixed(2));
// Mỗi màu: [sáng nhất, sáng, chính, đậm, đậm nhất]
const R={
 blue:['#a5dcff','#67b1ff','#2f83ed','#1a62d5','#0f45a8'],red:['#ffa48f','#ff6a4a','#f23a24','#cf2a18','#97180d'],
 gold:['#fdf3b0','#fde05a','#fdbf31','#f59a1e','#d9680f'],orange:['#ffd49a','#ffad4f','#fb8424','#e8620f','#b94608'],
 green:['#c6f7a0','#7fe07a','#45c263','#2a9a50','#18713a'],purple:['#e8c9ff','#c78bff','#9b57ee','#7434cf','#4f1fa0'],
 pink:['#ffd9e6','#ffa9c6','#f9719f','#df4a80','#a92c5c'],slate:['#a9b3c8','#74809a','#525d76','#394258','#232a3b'],
 silver:['#ffffff','#eceff7','#cbd3e3','#a2acc3','#747f99'],white:['#ffffff','#ffffff','#eef1f8','#d3d9e8','#a9b3cb'],
 cream:['#fffaf0','#fdf0d8','#f6dcb4','#e5bd84','#c09255'],brown:['#e0a878','#bd7a47','#965426','#6f3a17','#4a240c'],
 skin:['#fff0d8','#fedcb2','#fdc089','#f49a62','#d06c3c'],cyan:['#dff8ff','#9be6fb','#4fc6f0','#2398d3','#12689e'],
 black:['#8b94a8','#565f74','#363d4e','#232836','#12151f'],leaf:['#dcf5a0','#a5dc5f','#62b83f','#38892f','#1f6126'],
};
// Hình: các hàm dưới đây trả về chuỗi path. pg là đa giác bo góc (điểm [x, y, bán kính]).
const rr=(x,y,w,h,r=1)=>{const [a,b,c,d]=Array.isArray(r)?r:[r,r,r,r],A=(q,X,Y)=>q?`A${f(q)} ${f(q)} 0 0 1 ${f(X)} ${f(Y)}`:'';
 return `M${f(x+a)} ${f(y)}H${f(x+w-b)}${A(b,x+w,y+b)}V${f(y+h-c)}${A(c,x+w-c,y+h)}H${f(x+d)}${A(d,x,y+h-d)}V${f(y+a)}${A(a,x+a,y)}Z`};
const el=(x,y,rx,ry=rx,t=0)=>{const c=Math.cos(t*Math.PI/180)*rx,s=Math.sin(t*Math.PI/180)*rx;return `M${f(x-c)} ${f(y-s)}A${f(rx)} ${f(ry)} ${f(t)} 1 1 ${f(x+c)} ${f(y+s)}A${f(rx)} ${f(ry)} ${f(t)} 1 1 ${f(x-c)} ${f(y-s)}Z`};
const pg=(p,r=.6)=>{let s='';const n=p.length;p.forEach((q,i)=>{const a=p[(i+n-1)%n],b=p[(i+1)%n],R=q[2]??r,v=(m)=>{const l=Math.hypot(m[0]-q[0],m[1]-q[1])||1,t=Math.min(R,l/2);return [q[0]+(m[0]-q[0])/l*t,q[1]+(m[1]-q[1])/l*t]},u=v(a),w=v(b);
 s+=`${i?'L':'M'}${f(u[0])} ${f(u[1])}`+(R?`Q${f(q[0])} ${f(q[1])} ${f(w[0])} ${f(w[1])}`:'')});return s+'Z'};
// Đường cong mượt đi qua các điểm; [x, y, 0] là góc nhọn
const sm=(p,closed=true)=>{const n=p.length,g=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];let s=`M${f(p[0][0])} ${f(p[0][1])}`;
 for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),k=(b[2]??1)/6,m=(c[2]??1)/6;
  s+=`C${f(b[0]+(c[0]-a[0])*k)} ${f(b[1]+(c[1]-a[1])*k)} ${f(c[0]-(d[0]-b[0])*m)} ${f(c[1]-(d[1]-b[1])*m)} ${f(c[0])} ${f(c[1])}`}return s+(closed?'Z':'')};
const rot=(p,a,x=12,y=12)=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return p.map(([X,Y,...k])=>[x+(X-x)*c-(Y-y)*s,y+(X-x)*s+(Y-y)*c,...k])};
const flip=(p,x=12)=>p.map(([X,Y,...k])=>[2*x-X,Y,...k]).reverse();
const starP=(x,y,A,B,n=5,t=-90)=>[...Array(2*n)].map((_,i)=>{const a=(t+i*180/n)*Math.PI/180,q=i%2?B:A;return [x+q*Math.cos(a),y+q*Math.sin(a)]});
const star=(x,y,A,B=A*.52,r=A*.22,n=5,t=-90)=>pg(starP(x,y,A,B,n,t).map((p,i)=>[...p,i%2?r*.7:r]),r);
const spark=(x,y,A,q=.16)=>{const k=A*q,o=A*.1;return `M${f(x-o)} ${f(y-A+o)}Q${f(x)} ${f(y-A-o*.6)} ${f(x+o)} ${f(y-A+o)}Q${f(x+k*1.3)} ${f(y-k*1.3)} ${f(x+A-o)} ${f(y-o)}Q${f(x+A+o*.6)} ${f(y)} ${f(x+A-o)} ${f(y+o)}Q${f(x+k*1.3)} ${f(y+k*1.3)} ${f(x+o)} ${f(y+A-o)}Q${f(x)} ${f(y+A+o*.6)} ${f(x-o)} ${f(y+A-o)}Q${f(x-k*1.3)} ${f(y+k*1.3)} ${f(x-A+o)} ${f(y+o)}Q${f(x-A-o*.6)} ${f(y)} ${f(x-A+o)} ${f(y-o)}Q${f(x-k*1.3)} ${f(y-k*1.3)} ${f(x-o)} ${f(y-A+o)}Z`};
const heart=(x,y,w)=>{const s=w/2,X=a=>f(x+a*s),Y=a=>f(y+a*s);return `M${X(0)} ${Y(-.52)}C${X(.18)} ${Y(-.82)} ${X(.44)} ${Y(-.94)} ${X(.62)} ${Y(-.9)}C${X(.86)} ${Y(-.86)} ${X(1)} ${Y(-.62)} ${X(1)} ${Y(-.32)}C${X(1)} ${Y(.2)} ${X(.42)} ${Y(.62)} ${X(.1)} ${Y(.86)}Q${X(0)} ${Y(.93)} ${X(-.1)} ${Y(.86)}C${X(-.42)} ${Y(.62)} ${X(-1)} ${Y(.2)} ${X(-1)} ${Y(-.32)}C${X(-1)} ${Y(-.62)} ${X(-.86)} ${Y(-.86)} ${X(-.62)} ${Y(-.9)}C${X(-.44)} ${Y(-.94)} ${X(-.18)} ${Y(-.82)} ${X(0)} ${Y(-.52)}Z`};

function make(fn){
 const defs=[],out=[],seen=new Map();let n=0;
 const push=s=>out.push(s);
 const def=s=>{if(!seen.has(s)){const id='a'+(n++).toString(36);seen.set(s,id);defs.push(s.replace('ID',id))}return seen.get(s)};
 const st=a=>a.map((s,i)=>{const [o,c,q]=Array.isArray(s)?s:[a.length>1?i/(a.length-1):0,s];return `<stop${o?` offset="${f(o)}"`:''} stop-color="${c}"${q!==undefined?` stop-opacity="${f(q)}"`:''}/>`}).join('');
 const lin=(a,v=[.15,0,.85,1],u)=>`url(#${def(`<linearGradient id="ID" x1="${f(v[0])}" y1="${f(v[1])}" x2="${f(v[2])}" y2="${f(v[3])}"${u?' gradientUnits="userSpaceOnUse"':''}>${st(a)}</linearGradient>`)})`;
 const rad=(a,x=.5,y=.5,r=.5,u)=>`url(#${def(`<radialGradient id="ID" cx="${f(x)}" cy="${f(y)}" r="${f(r)}"${u?' gradientUnits="userSpaceOnUse"':''}>${st(a)}</radialGradient>`)})`;
 const clip=d=>def(`<clipPath id="ID"><path d="${d}"/></clipPath>`);
 const p=(d,fill,x='')=>push(`<path d="${d}" fill="${fill}"${x}/>`);
 const line=(d,c,w,o=1,x='')=>push(`<path d="${d}" stroke="${c}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round"${o<1?` opacity="${f(o)}"`:''}${x}/>`);
 const inside=(d,cb)=>{push(`<g clip-path="url(#${clip(d)})">`);cb();push('</g>')};
 const col=c=>typeof c==='string'&&R[c]?R[c]:c;
 // Đổ bóng của hình d lên hình on (mép mềm bằng nhiều lớp, không dùng filter)
 const shade=(on,d,dx=.35,dy=.6,o=.28,b=.7,c='#1b1220')=>inside(on,()=>{push(`<g transform="translate(${f(dx)} ${f(dy)})" fill="${c}" stroke="${c}" stroke-linejoin="round" opacity="${f(o)}">`);for(const k of [0,.2,.4,.6,.8,1])push(`<path d="${d}" stroke-width="${f(2*b*k)}" opacity=".24"/>`);push('</g>')});
 // Khối đặc: thân chuyển sắc, mép trong tối ở dưới phải, sáng ở trên trái
 const S=(d,ramp,o={})=>{const c=col(ramp),{g='l',rim=.42,hi=.6,lo=.55,on,sh}=o;
  if(on)shade(on,d,...(sh||[]));
  const fill={l:()=>lin([c[1],[.45,c[2]],[1,c[3]]]),v:()=>lin([c[1],[.45,c[2]],[1,c[3]]],[.5,0,.5,1]),
   s:()=>rad([c[0],[.26,c[1]],[.62,c[2]],[.88,c[3]],[1,c[2]]],.36,.28,.78),
   m:()=>lin([c[3],[.16,c[1]],[.3,c[0]],[.52,c[2]],[.86,c[3]],[1,c[2]]],[0,0,1,0]),
   f:()=>lin([c[1],c[2]],[.3,0,.7,1]),d:()=>lin([c[2],c[3],c[4]])}[g]();
  p(d,fill);
  if(o.in||rim)inside(d,()=>{if(o.in)o.in();if(rim){
   const dk=lin([[.35,c[4],0],[1,c[4],1]]),lt=lin([[0,c[0],1],[.42,c[0],0]]);
   line(d,dk,2*rim,lo*.5);line(d,dk,rim,lo*.6);line(d,lt,1.7*rim,hi*.6);line(d,lt,.7*rim,hi*.8)}});};
 // Ống tròn: nét dày có thân, mép tối, dải sáng
 const T=(d,w,ramp,o={})=>{const c=col(ramp),v=o.v||[4,2,20,22],{hi=.55}=o;
  if(o.on)inside(o.on,()=>{push('<g transform="translate(.3 .5)">');line(d,'#1b1220',w+.7,.12);line(d,'#1b1220',w,.16);push('</g>')});
  line(d,lin([c[3],c[4]],v,1),w);push(`<g transform="translate(${f(-w*.05)} ${f(-w*.07)})">`);line(d,lin([c[1],[.5,c[2]],c[3]],v,1),w*.8);push('</g>');
  if(hi){push(`<g transform="translate(${f(-w*.15)} ${f(-w*.17)})">`);line(d,c[0],w*.2,hi);push('</g>')}};
 // Khối hợp: mỗi phần là 'd' (mảng) hoặc [d, bề dày] (nét); viền tối, viền sáng, thân chung một chuyển sắc
 const U=(it,ramp,o={})=>{const c=col(ramp),v=o.v||[5,3,19,21],r=o.rim??.3,one=(x,F,e)=>Array.isArray(x)?line(x[0],F,x[1]+e):push(`<path d="${x}" fill="${F}"${e?` stroke="${F}" stroke-width="${f(e)}" stroke-linejoin="round"`:''}/>`),
  all=(F,e,dx=0,dy=0)=>{push(`<g transform="translate(${f(dx)} ${f(dy)})">`);it.forEach(x=>one(x,F,e));push('</g>')};
  all(lin([[0,c[2]],[.5,c[3]],[1,c[4]]],v,1),r*1.1,r*.16,r*.3);all(lin([[0,c[0]],[.6,c[1]],[1,c[2]]],v,1),r*.5,-r*.18,-r*.25);all(lin([c[1],[.5,c[2]],[1,c[3]]],v,1),0)};
 // Vệt bóng loáng
 const gloss=(d,o=.6,v=[.2,0,.7,1])=>p(d,lin([['0','#ffffff',.95],[1,'#ffffff',.05]].map(s=>[+s[0],s[1],s[2]]),v),` opacity="${f(o)}"`);
 // Quả cầu: thân tròn và vệt bóng
 const ball=(x,y,r,ramp,o={})=>{S(el(x,y,r),ramp,{g:'s',rim:r*.045+.1,...o});if(o.gl!==0)gloss(el(x-r*.4,y-r*.46,r*.3,r*.17,-38),o.gl??.75)};
 // Sắc độ cho hoạ tiết nằm trên quả cầu
 const round=(x,y,r)=>{p(el(x,y,r),rad([[0,'#ffffff',.28],[.4,'#ffffff',0],[.62,'#200a10',0],[1,'#200a10',.42]],f(x-r*.32),f(y-r*.42),r*1.62,1))};
 // Mượn hình nền có sẵn trong bộ: thu nhỏ, đổi chỗ
 const base=(name,s=1,x=0,y=0)=>{const t=readFileSync(path.join(SRC,`${name}.svg`),'utf8').replace(/<!--.*?-->/gs,'').replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');const k='b'+(n++).toString(36);
  push(`<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})">${t.replace(/id="([^"]+)"/g,`id="${k}$1"`).replace(/url\(#([^)]+)\)/g,`url(#${k}$1)`).replace(/href="#([^"]+)"/g,`href="#${k}$1"`)}</g>`)};
 // Huy hiệu góc dưới phải
 const badge=(kind,x=17.4,y=17.2,r=4.5)=>{const q={plus:'green',check:'green',minus:'orange',xmark:'red',alert:'red',heart:'pink',star:'gold',clock:'blue'}[kind],c=R[q];
  const d=el(x,y,r);S(d,q,{rim:.34});const w=r*.3,a=r*.46,W='#ffffff',G=(e,k)=>{push(`<g transform="translate(${f(r*.05)} ${f(r*.09)})">`);line(e,c[4],k,.35);push('</g>');line(e,W,k)};
  if(kind==='plus')G(`M${f(x-a)} ${f(y)}H${f(x+a)}M${f(x)} ${f(y-a)}V${f(y+a)}`,w);
  if(kind==='minus')G(`M${f(x-a)} ${f(y)}H${f(x+a)}`,w);
  if(kind==='xmark')G(`M${f(x-a*.75)} ${f(y-a*.75)}L${f(x+a*.75)} ${f(y+a*.75)}M${f(x+a*.75)} ${f(y-a*.75)}L${f(x-a*.75)} ${f(y+a*.75)}`,w);
  if(kind==='check')G(`M${f(x-a)} ${f(y+a*.08)}L${f(x-a*.25)} ${f(y+a*.75)}L${f(x+a)} ${f(y-a*.62)}`,w);
  if(kind==='alert')G(`M${f(x)} ${f(y-a*1.05)}V${f(y+a*.2)}M${f(x)} ${f(y+a*1.05)}v.01`,w);
  if(kind==='heart'){const h=heart(x,y+r*.05,r*1.05);push(`<g transform="translate(${f(r*.05)} ${f(r*.09)})" opacity=".35">`);p(h,c[4]);push('</g>');p(h,W)}
  if(kind==='star'){const h=star(x,y+r*.03,r*.68);push(`<g transform="translate(${f(r*.05)} ${f(r*.09)})" opacity=".4">`);p(h,c[4]);push('</g>');p(h,W)}
  if(kind==='clock'){S(el(x,y,r*.76),'white',{rim:.2,lo:.3});line(`M${f(x)} ${f(y-r*.42)}V${f(y+r*.03)}H${f(x+r*.36)}`,R.slate[3],r*.17)}};
 fn({p,line,S,T,U,ball,gloss,shade,inside,lin,rad,round,base,badge,push,R});
 return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${out.join('')}<defs>${defs.join('')}</defs></svg>\n`;
}
export {make,R,rr,el,pg,sm,rot,flip,star,spark,heart,f};
