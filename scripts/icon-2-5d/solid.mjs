// Dựng khối 2.5D từ nét của bản 2D (icons/outline): dành cho nhóm ký hiệu (mũi tên, bố cục, thiết kế, soạn thảo).
// Tự nhận ra mũi tên (nét + đầu 3 điểm), khung kín (thành tấm đặc, hình bên trong thành màu trắng), nét thường (thành thanh dày).
// Phần `data-color="color-2"` của bản 2D lấy màu phụ. Chữ, số và hình có nét chồng nhau thường phải vẽ tay trong recipes.mjs.
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { el, make, pg, R, rr } from "./kit.mjs";

const I = path.resolve(import.meta.dirname, "../../icons/outline");
const at = {};
for (const c of readdirSync(I)) for (const x of readdirSync(path.join(I, c))) if (x.endsWith(".svg")) at[x.slice(0, -4)] = c;
const A=(s,k)=>{const m=s.match(new RegExp(`(?:^|\\s)${k}="([^"]*)"`));return m?m[1]:null},N=(s,k,d=0)=>+(A(s,k)??d);
const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),un=(a,b)=>{const l=D(a,b)||1;return [(b[0]-a[0])/l,(b[1]-a[1])/l]};
// Path thành các đường con: điểm lấy mẫu, thẳng hay cong, kín hay hở
function flat(d){const tk=[];const re=/([a-zA-Z])|([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/g;let m,cmd='',cnt=0;while((m=re.exec(d))){if(m[1]){cmd=m[1];cnt=0;tk.push(cmd)}else{if(/a/i.test(cmd)&&(cnt%7===3||cnt%7===4)){const s=m[2];tk.push(+s[0]);re.lastIndex-=s.length-1}else tk.push(+m[2]);cnt++}}
 const S=[];let i=0,c,x=0,y=0,sx=0,sy=0,px,py,cur;const add=(X,Y,l)=>{cur.p.push([X,Y,l?1:0]);x=X;y=Y},n=()=>tk[i++];
 const cub=(a,b,q,r,X,Y)=>{const x0=x,y0=y,k=Math.max(3,Math.min(24,Math.ceil((Math.hypot(a-x0,b-y0)+Math.hypot(q-a,r-b)+Math.hypot(X-q,Y-r))/.45)));for(let j=1;j<=k;j++){const t=j/k,u=1-t;cur.p.push([u*u*u*x0+3*u*u*t*a+3*u*t*t*q+t*t*t*X,u*u*u*y0+3*u*u*t*b+3*u*t*t*r+t*t*t*Y,0])}x=X;y=Y};
 while(i<tk.length){if(typeof tk[i]==='string')c=n();const r=c===c.toLowerCase(),C=c.toUpperCase(),ox=r?x:0,oy=r?y:0;
  if(C==='M'){sx=ox+n();sy=oy+n();cur={p:[[sx,sy,1]],z:0};S.push(cur);x=sx;y=sy;c=r?'l':'L';px=null}
  else if(C==='L'){add(ox+n(),oy+n(),1);px=null}else if(C==='H'){add(ox+n(),y,1);px=null}else if(C==='V'){add(x,oy+n(),1);px=null}
  else if(C==='C'){const v=[n(),n(),n(),n(),n(),n()].map((q,j)=>q+(j%2?oy:ox));px=v[2];py=v[3];cub(...v)}
  else if(C==='S'){const v=[n(),n(),n(),n()].map((q,j)=>q+(j%2?oy:ox)),a=px==null?x:2*x-px,b=px==null?y:2*y-py;px=v[0];py=v[1];cub(a,b,...v)}
  else if(C==='Q'){const v=[n(),n(),n(),n()].map((q,j)=>q+(j%2?oy:ox));cub(x+(v[0]-x)*2/3,y+(v[1]-y)*2/3,v[2]+(v[0]-v[2])*2/3,v[3]+(v[1]-v[3])*2/3,v[2],v[3])}
  else if(C==='A'){let rx=Math.abs(n()),ry=Math.abs(n());const ph=n()*Math.PI/180,L=n(),W=n(),X=ox+n(),Y=oy+n(),co=Math.cos(ph),si=Math.sin(ph),dx=(x-X)/2,dy=(y-Y)/2,a=co*dx+si*dy,b=-si*dx+co*dy;const la=a*a/rx/rx+b*b/ry/ry;if(la>1){rx*=Math.sqrt(la);ry*=Math.sqrt(la)}
   const q=(L===W?-1:1)*Math.sqrt(Math.max(0,(rx*rx*ry*ry-rx*rx*b*b-ry*ry*a*a)/(rx*rx*b*b+ry*ry*a*a)))||0,u=q*rx*b/ry,v=-q*ry*a/rx,cx=co*u-si*v+(x+X)/2,cy=si*u+co*v+(y+Y)/2;let t=Math.atan2((b-v)/ry,(a-u)/rx),e=Math.atan2((-b-v)/ry,(-a-u)/rx)-t;if(W&&e<0)e+=2*Math.PI;if(!W&&e>0)e-=2*Math.PI;
   const k=Math.max(2,Math.ceil(Math.abs(e)/.3));for(let j=1;j<=k;j++){const g=t+e*j/k;cur.p.push([cx+rx*Math.cos(g)*co-ry*Math.sin(g)*si,cy+rx*Math.cos(g)*si+ry*Math.sin(g)*co,0])}x=X;y=Y;px=null}
  else if(C==='Z'){cur.z=1;x=sx;y=sy;px=null}else i++}
 return S.map(s=>{const p=s.p.filter((q,j)=>!j||D(q,s.p[j-1])>.02);if(s.z&&p.length>2&&D(p[0],p[p.length-1])<.03)p.pop();return {p,z:s.z,st:p.every(q=>q[2])}}).filter(s=>s.p.length)}
const parts=n=>{const t=readFileSync(path.join(I,at[n],`${n}.svg`),'utf8'),out=[];for(const m of t.matchAll(/<(line|polyline|polygon|path|rect|circle|ellipse)\s([^>]*?)\/?>/g)){const [,g,s]=m;let d;
 if(g==='line')d=`M${N(s,'x1')} ${N(s,'y1')}L${N(s,'x2')} ${N(s,'y2')}`;else if(g==='path')d=A(s,'d');else if(g==='rect')d=rr(N(s,'x'),N(s,'y'),N(s,'width'),N(s,'height'),N(s,'rx'));
 else if(g==='circle')d=el(N(s,'cx'),N(s,'cy'),N(s,'r'));else if(g==='ellipse')d=el(N(s,'cx'),N(s,'cy'),N(s,'rx'),N(s,'ry'));else d='M'+A(s,'points').trim().split(/[\s,]+/).join(' ')+(g==='polygon'?'Z':'');
 let T=q=>q;const tf=A(s,'transform');if(tf){const k=[...tf.matchAll(/(\w+)\(([^)]*)\)/g)].map(([,o,v])=>[o,v.trim().split(/[\s,]+/).map(Number)]);T=q=>k.reduceRight((q,[o,v])=>{if(o==='translate')return [q[0]+v[0],q[1]+(v[1]||0),q[2]];if(o==='rotate'){const a=v[0]*Math.PI/180,X=v[1]||0,Y=v[2]||0;return [X+(q[0]-X)*Math.cos(a)-(q[1]-Y)*Math.sin(a),Y+(q[0]-X)*Math.sin(a)+(q[1]-Y)*Math.cos(a),q[2]]}if(o==='matrix')return [v[0]*q[0]+v[2]*q[1]+v[4],v[1]*q[0]+v[3]*q[1]+v[5],q[2]];return q},q)}
 const F=A(s,'fill'),K=A(s,'stroke'),solid=F&&F!=='none'&&(!K||K==='none');for(const q of flat(d))out.push({...q,p:q.p.map(T),z:q.z||solid?1:0,solid,two:A(s,'data-color')==='color-2',w:N(s,'stroke-width',1.5)})}return out};
const area=p=>{let a=0;p.forEach((q,i)=>{const b=p[(i+1)%p.length];a+=q[0]*b[1]-b[0]*q[1]});return a/2};
const mid=p=>{const X=p.map(q=>q[0]),Y=p.map(q=>q[1]);return [(Math.min(...X)+Math.max(...X))/2,(Math.min(...Y)+Math.max(...Y))/2]};
const has=(p,[x,y])=>{let c=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c});return c};
// Viền ngoài của hình kín, nở ra e
const grow=(p,e)=>{const s=area(p)>0?1:-1,n=p.length;return pg(p.map((q,i)=>{const a=p[(i+n-1)%n],b=p[(i+1)%n],u=un(a,q),v=un(q,b),nx=(u[1]+v[1])/2,ny=-(u[0]+v[0])/2,l=nx*nx+ny*ny||1,k=Math.min(1/l,2.2);return [q[0]+nx*k*e*s,q[1]+ny*k*e*s,q[2]&&(!a[2]||1)?(Math.abs(u[0]*v[1]-u[1]*v[0])>.3?e:9):9]}),9)};
// Nét thành khối: hai bên và đầu bo tròn, hoặc đầu mũi tên (h: nửa bề rộng đầu)
const bar=(p,w,h0=0,h1=0,cap=.5)=>{const cut=(q,l)=>{q=[...q];while(q.length>2&&D(q[q.length-1],q[q.length-2])<l){l-=D(q[q.length-1],q[q.length-2]);q.pop()}const a=q[q.length-1],u=un(q[q.length-2],a);q[q.length-1]=[a[0]-u[0]*l,a[1]-u[1]*l,a[2]];return q};
 let tip1,tip0;const dirE=q=>{const e=q[q.length-1];let j=q.length-2;while(j>0&&D(q[j],e)<1.6)j--;return un(q[j],e)};if(h1){tip1=[p[p.length-1],dirE(cut(p,h1*.5).concat([p[p.length-1]]))];p=cut(p,h1*.92)}if(h0){const r=[...p].reverse();tip0=[r[0]&&r[r.length-1],dirE(r)];p=cut(r,h0*.92).reverse()}
 {const a=p[0],z=p[p.length-1],m=Math.min(w*.7,D(a,z)*.3);p=p.filter((q,i)=>!i||i===p.length-1||q[2]||(D(q,a)>m&&D(q,z)>m))}
 const n=p.length,L=[],Q=[];p.forEach((q,i)=>{const u=i?un(p[i-1],q):un(q,p[1]||[q[0]+1,q[1]]),v=i<n-1?un(q,p[i+1]):u,nx=-(u[1]+v[1])/2,ny=(u[0]+v[0])/2,k=Math.min(1/(nx*nx+ny*ny||1),2),t=u[0]*v[1]-u[1]*v[0],end=!i||i===n-1,cr=Math.abs(t)>.3,g=s=>end?((i?h1:h0)?w*.12:w*cap):cr?(s*t>0?w*.12:w*.62):9;
  L.push([q[0]+nx*k*w/2,q[1]+ny*k*w/2,g(1)]);Q.push([q[0]-nx*k*w/2,q[1]-ny*k*w/2,g(-1)])});
 const head=([e,u],h,s)=>{const b=[e[0]-u[0]*h*.98,e[1]-u[1]*h*.98],y=[-u[1],u[0]],W=h+.55,r=Math.min(1,h*.24);return [[b[0]+y[0]*W*s,b[1]+y[1]*W*s,r],[e[0]+u[0]*.85,e[1]+u[1]*.85,r],[b[0]-y[0]*W*s,b[1]-y[1]*W*s,r]]};
 return pg([...L,...(h1?head(tip1,h1,1):[]),...Q.reverse(),...(h0?head(tip0,h0,1):[])],0)};
function plan(n){const P=parts(n),used=new Set(),arrows=[];
 P.forEach((h,i)=>{if(h.z||!h.st||h.p.length!==3)return;const [a,t,b]=h.p,la=D(a,t),lb=D(b,t);if(la/lb>1.3||lb/la>1.3)return;const c=((a[0]-t[0])*(b[0]-t[0])+(a[1]-t[1])*(b[1]-t[1]))/la/lb;if(c>.45||c<-.45)return;const g=un([(a[0]+b[0])/2,(a[1]+b[1])/2],t);let best=null;
  P.forEach((s,j)=>{if(s.z||j===i||s.p.length<2)return;for(const e of [0,1]){const q=e?s.p:[...s.p].reverse(),z=q[q.length-1],d=D(z,t);let k=q.length-2;while(k>0&&D(q[k],z)<1.6)k--;const u=un(q[k],z),o=u[0]*g[0]+u[1]*g[1];if(d<1.3&&o>.6&&(!best||d<best.d))best={j,e,d}}});
  if(best){used.add(i);arrows.push({...best,h:D(a,b)/2})}});
 const by={};for(const a of arrows)(by[a.j]??=[0,0])[a.e]=a.h;return {P,used,by}}
const solid=(n,o={})=>make(k=>{const {main='blue',acc='orange',thick}=o,{P,used,by}=plan(n),big=P.filter(x=>x.z&&!x.solid&&Math.abs(area(x.p))>55),opens=P.filter((x,i)=>!x.z&&!used.has(i)),W=thick||(big.length?1.75:opens.length<=2?3.1:opens.length<=4?2.5:2);
 k.push('<g transform="translate(1.05 1.05) scale(1.2167)">');for(const b of big)k.S(grow(b.p,.75),b.two&&big.length>1?acc:main,{rim:.32});const on=x=>big.find(b=>b!==x&&has(b.p,mid(x.p)));
 P.forEach((x,i)=>{if(big.includes(x)||used.has(i))return;const w=on(x),c=w?'white':x.two?acc:main;let d;
  if(x.z)d=grow(x.p,x.solid?(w?.15:.3):w?.25:.75);else{const h=by[i],hh=h?Math.max(...h):0,t=h?Math.min(Math.max(hh*.86,1.7),3.3):W;d=x.p.length<2||x.p.every(q=>D(q,x.p[0])<.1)?el(x.p[0][0],x.p[0][1],w?1:1.15):bar(x.p,w?Math.min(t,1.9):t,h?h[0]:0,h?h[1]:0,h?.3:.5)}
  if(w){k.push('<g transform="translate(.1 .22)">');k.p(d,R[main][4],' opacity=".4"');k.push('</g>')}k.S(d,c,{rim:w?.12:.26,lo:w?.35:.55})});k.push('</g>')});
export {solid};
export const has2d=n=>Boolean(at[n]);
