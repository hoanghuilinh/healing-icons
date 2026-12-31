// So hình nghỉ và khung cuối với SVG gốc ở cỡ lớn (15 px mỗi đơn vị), đủ 4 style. Chỉ báo chỗ lệch dày từ 0,2 đơn vị trở lên,
// Khung cuối đo ở 0,1 ms trước khi hết lượt; cú trả chỗ của dấu sát mép (dưới 0,27 đơn vị) thì `giat.cjs` đo. Lệch dưới ngưỡng thì bỏ qua,
// nên không báo nhầm răng cưa như phép đếm điểm ảnh ở ảnh nhỏ của xem.ts.
// node --experimental-strip-types --no-warnings scripts/motion-vat/nghi.ts <tên,tên | tat-ca> [--tu-do] [--goc <thư mục repo khác>] [--nho: in thêm chỗ lệch ở 24 px để xem mắt]
import { readFileSync, readdirSync } from "node:fs";
import http from "node:http";
import nodeModule, { createRequire } from "node:module";
import path from "node:path";
import sharp from "sharp";
import { normalizeSvg } from "../lib/svg-normalize.ts";

// Kiểu của @types/node trong repo chưa có hàm này.
const { stripTypeScriptTypes } = nodeModule as unknown as { stripTypeScriptTypes: (s: string) => string };
const { chromium } = createRequire(import.meta.url)("playwright");
const a = process.argv.slice(2), TD = a.includes("--tu-do"), ROOT = a.includes("--goc") ? a[a.indexOf("--goc") + 1] : path.resolve(import.meta.dirname, "../..");
const DIR = path.join(ROOT, TD ? "motion/ky-td" : "motion/ky"), STYLES = ["outline", "outline-duo", "fill", "fill-duo"], PX = 360, O = 372, H = O + 32;
const names = a[0] === "tat-ca" ? readdirSync(DIR).filter((f) => /^[^_].*\.mjs$/.test(f)).map((f) => f.slice(0, -4)) : a[0].split(",");
const nhom = new Map<string, string>();
for (const c of readdirSync(path.join(ROOT, "icons/outline"))) for (const f of readdirSync(path.join(ROOT, "icons/outline", c))) nhom.set(f.slice(0, -4), c);
const VB = /viewBox="([^"]+)"/.exec(readFileSync(path.join(ROOT, "icons/outline", nhom.get(names[0])!, names[0] + ".svg"), "utf8"))![1], U = PX / +VB.split(" ")[2] / 15;
const js = (f: string) => stripTypeScriptTypes(readFileSync(path.join(ROOT, "src/lib", f + ".ts"), "utf8")).replace(/from "\.\/([a-z-]+)(\.ts)?"/g, 'from "./$1.js"').replace(/import SPRINGS from .*;/, "const SPRINGS={};");
const srv = http.createServer((q, r) => { const m = /\/(motion-[a-z]+)\.js/.exec(q.url!); r.setHeader("content-type", m ? "text/javascript" : "text/html"); r.end(m ? js(m[1]) : "<!doctype html><body style='margin:0'>"); });
await new Promise<void>((d) => srv.listen(0, d));
const b = await chromium.launch(), CO = 5, NHO = 60;
let xau = 0;
const lo = async (ns: string[]) => {
  const p = await b.newPage({ viewport: { width: O * 12, height: H * ns.length } });
  await p.goto(`http://localhost:${(srv.address() as { port: number }).port}/`);
  const K = await Promise.all(ns.map(async (n) => { const k = (await import(path.join(DIR, n + ".mjs"))).default; return { n, ve: k.ve, spec: k.spec, goc: Object.fromEntries(STYLES.map((s) => [s, normalizeSvg(readFileSync(path.join(ROOT, "icons", s, nhom.get(n)!, n + ".svg"), "utf8"), n).body])) }; }));
  await p.evaluate(async ({ K, STYLES, PX, O, H, VB }: { K: { n: string; ve: Record<string, string>; spec: { dur: number }; goc: Record<string, string> }[]; STYLES: string[]; PX: number; O: number; H: number; VB: string }) => {
    const m = await import("/motion-runtime.js" as string);
    document.body.innerHTML = "<style>div{position:absolute;overflow:hidden}svg{display:block}</style>";
    K.forEach((k, i) => STYLES.forEach((s, j) => [k.goc[s], k.ve[s], k.ve[s]].forEach((h, c) => {
      const d = document.createElement("div"); d.style.cssText = `left:${(j * 3 + c) * O + 6}px;top:${i * H + 6}px`;
      d.innerHTML = `<svg width="${PX}" height="${PX}" viewBox="${VB}" fill="none">${h.replaceAll("ID", `i${i}${j}${c}`)}</svg>`; document.body.append(d);
      if (c < 2) { const n = document.createElement("div"); n.style.cssText = `left:${(j * 3 + c) * O + 6}px;top:${i * H + O + 4}px`; n.innerHTML = `<svg width="24" height="24" viewBox="${VB}" fill="none">${h.replaceAll("ID", `n${i}${j}${c}`)}</svg>`; document.body.append(n); }
      if (c === 2) { m.playKeyframes(d.firstChild, k.spec); d.getAnimations({ subtree: true }).forEach((x) => { x.pause(); x.currentTime = k.spec.dur - 0.1; }); }
    })));
  }, { K, STYLES, PX, O, H, VB });
  const { data, info } = await sharp(await p.screenshot()).greyscale().raw().toBuffer({ resolveWithObject: true });
  ns.forEach((n, i) => STYLES.forEach((s, j) => ["nghỉ", "cuối"].forEach((ten, c) => {
    const at = (cot: number, x: number, y: number) => data[(i * H + y) * info.width + (j * 3 + cot) * O + x];
    const lech = new Uint8Array(O * O); for (let y = 0; y < O; y++) for (let x = 0; x < O; x++) if (Math.abs(at(0, x, y) - at(c + 1, x, y)) > 60) lech[y * O + x] = 1;
    let q = 0, X = 0, Y = 0; for (let y = 1; y < O - 1; y++) for (let x = 1; x < O - 1; x++) { let du = 1; for (let k = -1; k < 2 && du; k++) for (let l = -1; l < 2; l++) if (!lech[(y + k) * O + x + l]) { du = 0; break; } if (du) { q++; X = x; Y = y; } }
    if (q > 4) { xau++; console.log(`${n} ${s} ${ten}: lệch ${(q / (15 * U) ** 2).toFixed(3)} đơn vị vuông, quanh ${((X - 6) / (15 * U)).toFixed(1)} ${((Y - 6) / (15 * U)).toFixed(1)}`); }
  })));
  // Cỡ 24 px: hai nét gối nhau làm rìa đậm thành chấm. Chỉ để tham khảo, không tính lỗi: chỗ cắt nét nào cũng lệch một điểm ảnh 40 đến 100, mắt không thấy.
  if (a.includes("--nho")) ns.forEach((n, i) => STYLES.forEach((s, j) => {
    const nho = (c: number, x: number, y: number) => data[(i * H + O + 4 + y) * info.width + (j * 3 + c) * O + 6 + x];
    let m = 0, X = 0, Y = 0; for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) { const d = Math.abs(nho(0, x, y) - nho(1, x, y)); if (d > m) { m = d; X = x; Y = y; } }
    if (m > NHO) console.log(`(xem mắt) ${n} ${s} nghỉ 24 px: lệch ${m} trên 255, ở ${X} ${Y}`);
  }));
  await p.close();
};
const lot: string[][] = []; for (let i = 0; i < names.length; i += CO) lot.push(names.slice(i, i + CO));
await Promise.all([0, 1].map(async () => { for (let l; (l = lot.shift()); ) await lo(l); }));
await b.close(); srv.close();
console.log(xau ? `${xau} chỗ lệch` : `đạt (${names.length} icon)`); process.exitCode = xau ? 1 : 0;
