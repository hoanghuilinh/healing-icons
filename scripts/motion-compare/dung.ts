/* eslint-disable */
// @ts-nocheck
// Dựng trang so sánh animation (bản đang chạy trên web cạnh bản mới). Cách chạy: README.md cùng thư mục.
//   node --experimental-strip-types scripts/motion-compare/dung.ts <thư mục cu> <thư mục ra>
import fs from "node:fs"; import path from "node:path"; import { stripTypeScriptTypes } from "node:module";
const R=path.resolve(import.meta.dirname,"../.."), [CU,O]=process.argv.slice(2);
const {normalizeSvg}=await import(R+"/scripts/lib/svg-normalize.ts"),{parseSvgBody,serialize}=await import(R+"/src/lib/svg-node.ts"),{tagAtoms}=await import(R+"/scripts/lib/atoms.ts"),{parseVat}=await import(R+"/scripts/motion-vat/dsl.ts");
const J=(f:string)=>JSON.parse(fs.readFileSync(f,"utf8"));
const icons=J(CU+"/icons.json"),old=J(CU+"/motion.json"),kf=J(R+"/motion/keyframes/vat.json"),mp=J(R+"/motion/vat-map.json"),lab=J(R+"/data/categories.json");
const y:Record<string,string>={}; for(const f of fs.readdirSync(R+"/motion/vat"))if(f.endsWith(".txt"))for(const r of parseVat(fs.readFileSync(R+"/motion/vat/"+f,"utf8"),f))y[r.name]=r.idea;
const T:Record<string,string>={press:"Cả icon nhấn vào trong rồi về.",wiggle:"Cả icon lắc.",flip:"Cả icon lật.",squash:"Cả icon co giãn.",move:"Cả icon dịch rồi về.",spin:"Cả icon xoay.",pop:"Cả icon phồng lên rồi về.",tilt:"Cả icon nghiêng rồi về."};
const moTa=(s:any)=>!s?"Mẫu chung của danh mục.":T[s.kind]??"Từng bộ phận chuyển động.";
const KY:Record<string,any>={};for(const f of fs.readdirSync(R+"/motion/ky"))if(!f.startsWith("_"))KY[f.slice(0,-4)]=(await import(R+"/motion/ky/"+f)).default;
fs.mkdirSync(O+"/d",{recursive:true}); fs.mkdirSync(O+"/js",{recursive:true});
const cats:Record<string,string[]>={}, idx:any[]=[];
for(const i of icons){const m=kf[i.n]?Object.fromEntries(i.s.map((s:string)=>{const raw=normalizeSvg(fs.readFileSync(`${R}/icons/${s}/${i.c}/${i.n}.svg`,"utf8"),i.n).body;const k=tagAtoms(parseSvgBody(raw),mp[i.n][s]);if(!k)throw Error(i.n+s);return[s,serialize(k)]})):null;
 (cats[i.c]??=[]).push(JSON.stringify({n:i.n,cu:i.b,moi:KY[i.n]?.ve??m,kc:old[i.n]??null,fit:old.__fit[i.n]??null,km:KY[i.n]?.spec??kf[i.n]??null,tc:moTa(old[i.n]),tm:KY[i.n]?.y?KY[i.n].y+".":(y[i.n]??"Đang làm.")}));idx.push([i.n,i.c,(i.t??[]).slice(0,8).join(" ")])}
for(const[c,l]of Object.entries(cats))fs.writeFileSync(`${O}/d/${c}.json`,"[\n"+l.join(",\n")+"\n]\n");
fs.writeFileSync(O+"/d/index.json",JSON.stringify({lab,icons:idx}));
const strip=(f:string)=>stripTypeScriptTypes(fs.readFileSync(R+"/src/lib/"+f+".ts","utf8"),{mode:"strip"}).replace(/from "\.\/(motion-[a-z]+)(\.ts)?"/g,'from "./$1.js"').replace(/import SPRINGS from .*;/,"const SPRINGS = "+fs.readFileSync(R+"/motion/springs.json","utf8").trim()+";");
for(const f of["motion-core","motion-runtime","motion-presets"])fs.writeFileSync(`${O}/js/${f}.js`,strip(f));
fs.copyFileSync(import.meta.dirname+"/index.html",O+"/index.html");fs.copyFileSync(import.meta.dirname+"/trang.js",O+"/js/trang.js");
console.log(idx.length,Object.keys(kf).length);
