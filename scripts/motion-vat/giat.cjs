/* eslint-disable @typescript-eslint/no-require-imports */
// Đo cú giật ở hai đầu: so khung 3 ms và khung (dài - 3) ms với lúc nghỉ, 18 px mỗi đơn vị, đủ 4 style.
// In cạnh ô vuông đặc lớn nhất nằm trọn trong phần khác nhau (đơn vị khung 24). node scripts/motion-vat/giat.cjs <tên,tên> [ngưỡng, mặc định 0.27]
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),nm=require('module');const sharp=require('sharp');const R=require('path').resolve(__dirname,'../..');
const S=432,NG=+(process.argv[3]||0.27);
(async()=>{const js=f=>nm.stripTypeScriptTypes(fs.readFileSync(`${R}/src/lib/${f}.ts`,'utf8')).replace(/from "\.\/([a-z-]+)(\.ts)?"/g,'from "./$1.js"').replace(/import SPRINGS from .*;/,'const SPRINGS={};');
const sv=http.createServer((q,r)=>{const m=/\/(motion-[a-z]+)\.js/.exec(q.url);r.setHeader('content-type',m?'text/javascript':'text/html');r.end(m?js(m[1]):'<!doctype html><body style="margin:0">')});await new Promise(d=>sv.listen(0,d));const b=await chromium.launch();
const p=await b.newPage({viewport:{width:3*S,height:4*S}});await p.goto(`http://localhost:${sv.address().port}/`);
for(const n of process.argv[2].split(',')){const K=(await import(`${R}/motion/${process.env.TD?"ky-td":"ky"}/${n}.mjs`)).default,sts=Object.keys(K.ve);
await p.evaluate(async({K,sts,S})=>{const m=await import('/motion-runtime.js');document.body.innerHTML='<style>div{position:absolute}svg{display:block}</style>';sts.forEach((st,y)=>[null,3,K.spec.dur-3].forEach((t,x)=>{const d=document.createElement('div');d.style=`left:${x*S}px;top:${y*S}px`;d.innerHTML=`<svg width=${S} height=${S} viewBox="0 0 24 24">${K.ve[st].replaceAll('ID','g'+y+x)}</svg>`;document.body.append(d);if(t!==null){m.playKeyframes(d.firstChild,K.spec);d.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=t})}}))},{K,sts,S});
const {data:D,info:I}=await sharp(await p.screenshot()).greyscale().raw().toBuffer({resolveWithObject:true});
sts.forEach((st,r)=>{const o=[1,2].map(c=>{let best=0,at='';let tr=new Int16Array(S+1);for(let y=0;y<S;y++){const cu=new Int16Array(S+1);for(let x=0;x<S;x++){const i=(r*S+y)*I.width;if(Math.abs(D[i+x]-D[i+c*S+x])>40){const v=1+Math.min(cu[x],tr[x+1],tr[x]);cu[x+1]=v;if(v>best){best=v;at=`${((x-v/2)/18).toFixed(1)},${((y-v/2)/18).toFixed(1)}`}}}tr=cu}return [best/18,at]});
if(o.some(v=>v[0]>=NG))console.log(n,st,`đầu ${o[0][0].toFixed(2)} (${o[0][1]})`,`cuối ${o[1][0].toFixed(2)} (${o[1][1]})`)})}
await b.close();sv.close()})()
