/* eslint-disable @typescript-eslint/no-require-imports */
// Đo nhoè lúc đổi hình nghỉ và hình động: so các khung trong 2 ms đầu, 2,5 ms cuối với lúc nghỉ, 9 px mỗi đơn vị, đủ 4 style.
// In cạnh ô vuông đặc lớn nhất có độ sáng lệch quá 20/255 (đơn vị khung 24). node scripts/motion-vat/nhoe.cjs <tên,tên> [ngưỡng, mặc định 0.53]
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),nm=require('module');const sharp=require('sharp');const R=require('path').resolve(__dirname,'../..');
const S=216,NG=+(process.argv[3]||0.53),MOC=[.5,1,1.5,2,-2.5,-2,-1.5,-1,-.5];
(async()=>{const js=f=>nm.stripTypeScriptTypes(fs.readFileSync(`${R}/src/lib/${f}.ts`,'utf8')).replace(/from "\.\/([a-z-]+)(\.ts)?"/g,'from "./$1.js"').replace(/import SPRINGS from .*;/,'const SPRINGS={};');
const sv=http.createServer((q,r)=>{const m=/\/(motion-[a-z]+)\.js/.exec(q.url);r.setHeader('content-type',m?'text/javascript':'text/html');r.end(m?js(m[1]):'<!doctype html><body style="margin:0">')});await new Promise(d=>sv.listen(0,d));const b=await chromium.launch();
const p=await b.newPage({viewport:{width:10*S,height:4*S}});await p.goto(`http://localhost:${sv.address().port}/`);
for(const n of process.argv[2].split(',')){const K=(await import(`${R}/motion/${process.env.TD?"ky-td":"ky"}/${n}.mjs`)).default,sts=Object.keys(K.ve);
await p.evaluate(async({K,sts,S,MOC})=>{const m=await import('/motion-runtime.js');document.body.innerHTML='<style>div{position:absolute}svg{display:block}</style>';sts.forEach((st,y)=>[null,...MOC.map(t=>t<0?K.spec.dur+t:t)].forEach((t,x)=>{const d=document.createElement('div');d.style=`left:${x*S}px;top:${y*S}px`;d.innerHTML=`<svg width=${S} height=${S} viewBox="0 0 24 24">${K.ve[st].replaceAll('ID','g'+y+x)}</svg>`;document.body.append(d);if(t!==null){m.playKeyframes(d.firstChild,K.spec);d.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=t})}}))},{K,sts,S,MOC});
const {data:D,info:I}=await sharp(await p.screenshot()).greyscale().raw().toBuffer({resolveWithObject:true});
sts.forEach((st,r)=>{const o=MOC.map((_,j)=>j+1).map(c=>{let best=0,at='';let tr=new Int16Array(S+1);for(let y=0;y<S;y++){const cu=new Int16Array(S+1);for(let x=0;x<S;x++){const i=(r*S+y)*I.width;if(Math.abs(D[i+x]-D[i+c*S+x])>20){const v=1+Math.min(cu[x],tr[x+1],tr[x]);cu[x+1]=v;if(v>best){best=v;at=`${((x-v/2)/9).toFixed(1)},${((y-v/2)/9).toFixed(1)}`}}}tr=cu}return [best/9,at]});
const w=o.map((v,i)=>[v,MOC[i]]).filter(v=>v[0][0]>=NG);if(w.length)console.log(n,st,w.map(([v,t])=>`${t}: ${v[0].toFixed(2)} (${v[1]})`).join(' | '))})}
await b.close();sv.close()})()
