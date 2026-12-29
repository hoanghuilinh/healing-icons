/* eslint-disable @typescript-eslint/no-require-imports */
// khe hở nhỏ nhất giữa các phần (bản outline), mỗi 10 ms; và biên
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),nm=require('module');const R='/home/user/healing-icons';
(async()=>{const js=f=>nm.stripTypeScriptTypes(fs.readFileSync(`${R}/src/lib/${f}.ts`,'utf8')).replace(/from "\.\/([a-z-]+)(\.ts)?"/g,'from "./$1.js"').replace(/import SPRINGS from .*;/,'const SPRINGS={};');
const sv=http.createServer((q,r)=>{const m=/\/(motion-[a-z]+)\.js/.exec(q.url);r.setHeader('content-type',m?'text/javascript':'text/html');r.end(m?js(m[1]):'<body style="margin:0">')});await new Promise(d=>sv.listen(0,d));
const b=await chromium.launch(),p=await b.newPage();await p.goto(`http://localhost:${sv.address().port}/`);
for(const n of process.argv[2].split(',')){const K=(await import(`${R}/motion/ky/${n}.mjs`)).default;
const o=await p.evaluate(async K=>{const m=await import('/motion-runtime.js');document.body.innerHTML=`<svg viewBox="0 0 18 18" width=180 height=180>${K.ve.outline}</svg>`;const v=document.body.firstChild;
const G={};for(const e of [...v.querySelectorAll('path')].filter(e=>!e.closest('mask'))){const L=e.getTotalLength(),N=Math.ceil(L/.12);const P=[];for(let i=0;i<=N;i++){const q=e.getPointAtLength(L*i/N);P.push([q.x,q.y])}(G[e.dataset.part]??=[]).push({e,P,w:e.getAttribute('stroke-width')?.75:0})}
m.playKeyframes(v,K.spec);const A=v.getAnimations({subtree:true});A.forEach(a=>a.pause());const S=v.getScreenCTM().inverse();const names=Object.keys(G),res={};
for(let t=0;t<=K.spec.dur;t+=10){A.forEach(a=>a.currentTime=t);const W={};for(const k of names)W[k]=G[k].flatMap(({e,P,w})=>{const c=S.multiply(e.getScreenCTM()),s=Math.sqrt(Math.abs(c.a*c.d-c.b*c.c));return P.filter((_,i)=>{const o=parseFloat(getComputedStyle(e).strokeDashoffset)||0;if(!o)return 1;const l=+e.getAttribute('pathLength')||e.getTotalLength();return i/P.length<=1-o/l}).map(([x,y])=>[c.a*x+c.c*y+c.e,c.b*x+c.d*y+c.f,w*s])});
for(let i=0;i<names.length;i++)for(let j=i+1;j<names.length;j++){let d=99;for(const a of W[names[i]])for(const q of W[names[j]]){const z=Math.hypot(a[0]-q[0],a[1]-q[1])-a[2]-q[2];if(z<d)d=z}(res[names[i]+'~'+names[j]]??=[]).push([t,+d.toFixed(2)])}}return res},K);
console.log('## '+n);for(const k in o){const r=o[k],mn=r.reduce((a,b)=>b[1]<a[1]?b:a);const low=r.filter(x=>x[1]<Math.min(.98,r[0][1]-.03)).map(x=>x[0]);console.log(k,'nghỉ',r[0][1],'nhỏ nhất',mn[1],'lúc',mn[0],low.length?`| dưới 1: ${low[0]}..${low.at(-1)}`:'')}}
await b.close();sv.close()})()
