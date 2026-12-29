// Xem và kiểm icon làm kỹ (motion/ky/<tên>.mjs) bằng đúng engine của web.
//   npm run motion:ky -- <tên,tên> <thư mục ảnh>
// Ảnh: <tên>.png (24 khung x 4 style, mỗi style 2 hàng), <tên>-24.png (12 khung ở 24 px), <tên>-nho.png (16 và 20 px, nền sáng rồi tối).
// Đo ở cả 4 style: hình nghỉ và khung cuối trùng hình gốc; không ra ngoài 18 x 18; không nhảy hình giữa hai khung;
// rê chuột lại giữa chừng không giật; chạy xong sạch; đứng yên khi máy giảm chuyển động.
import nodeModule, { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import http from "node:http";
import path from "node:path";
import { stateAt, type KeyframeSpec } from "../../src/lib/motion-core.ts";
import { categoryOf } from "./load.ts";
import { normalizeSvg } from "../lib/svg-normalize.ts";
// Kiểu của @types/node trong repo chưa có hàm này (Node 22.13 trở lên đã có).
const { stripTypeScriptTypes } = nodeModule as unknown as { stripTypeScriptTypes: (s: string) => string };
const require = createRequire(import.meta.url), { chromium } = require("playwright"), sharp = require("sharp");
const ROOT = path.resolve(import.meta.dirname, "../.."), [names, out] = process.argv.slice(2);
const STYLES = ["outline", "outline-duo", "fill", "fill-duo"];
const js = (f: string) => stripTypeScriptTypes(readFileSync(path.join(ROOT, "src/lib", f + ".ts"), "utf8")).replace(/from "\.\/([a-z-]+)(\.ts)?"/g, 'from "./$1.js"').replace(/import SPRINGS from .*;/, "const SPRINGS={};");
const srv = http.createServer((q, r) => { const m = /\/(motion-[a-z]+)\.js/.exec(q.url!); r.setHeader("content-type", m ? "text/javascript" : "text/html"); r.end(m ? js(m[1]) : "<!doctype html><body style='margin:0'>"); });
await new Promise<void>((d) => srv.listen(0, d));
const b = await chromium.launch();
let bad = 0;
await Promise.all(names.split(",").map(async (n) => {
  const { default: K } = await import(path.join(ROOT, "motion/ky", n + ".mjs"));
  // Nhịp: góc quay và mức co giãn lớn nhất giữa hai khung 60 fps. Quá ngưỡng thì trông như nhảy hình.
  for (const [ten, bp] of Object.entries({ root: K.spec.root, ...K.spec.parts } as NonNullable<KeyframeSpec["parts"]>)) {
    if (!bp) continue;
    let r = 0, sc = 0;
    for (let t = 0; t < K.spec.dur; t += 1000 / 60) { const x = stateAt(bp, t), y = stateAt(bp, t + 1000 / 60); r = Math.max(r, Math.abs(y.r - x.r)); sc = Math.max(sc, Math.abs(y.sy - x.sy), Math.abs(y.sx - x.sx)); }
    if (r > 21 || sc > 0.7) { bad++; console.log(`${n} ${ten}: nhảy hình, mỗi khung quay ${r.toFixed(1)} độ, co giãn ${sc.toFixed(2)}`); }
  }
  const p = await b.newPage({ viewport: { width: 1212, height: 420 } });
  p.on("pageerror", (e: Error) => console.log(n, e.message));
  await p.goto(`http://localhost:${(srv.address() as { port: number }).port}/`);
  const goc = Object.fromEntries(STYLES.map((s) => [s, normalizeSvg(readFileSync(path.join(ROOT, "icons", s, categoryOf.get(n)!, n + ".svg"), "utf8"), n).body]));
  // Đo: mỗi khung vẽ có lề 6 đơn vị; 40 khung mỗi style
  const N = 44;
  await p.evaluate(async ({ K, goc, STYLES }: { K: { spec: KeyframeSpec; ve: Record<string, string> }; goc: Record<string, string>; STYLES: string[] }) => {
    const { playKeyframes } = await import("/motion-runtime.js" as string) as typeof import("../../src/lib/motion-runtime.ts");
    let id = 0;
    (window as unknown as { ve: unknown }).ve = (o: { px: number; pad: number; at: number[]; goc?: boolean; cot?: number }) => {
      document.body.innerHTML = `<style>svg{display:block;overflow:visible;--hi-c2:#2563eb}body{color:#111;background:#fff}.h{display:flex}.o{padding:${o.pad}px;flex:none}${o.pad < 9 ? ".o>svg{background:#f3f3f3}" : ""}</style>`;
      for (const s of STYLES) {
        const h = document.createElement("div"); h.className = "h"; if (o.cot) h.style.cssText = `flex-wrap:wrap;width:${o.cot * (o.px + 2 * o.pad)}px`; document.body.append(h);
        for (const u of o.goc ? [-1, ...o.at] : o.at) {
          const c = document.createElement("div"); c.className = "o"; h.append(c);
          c.innerHTML = `<svg width="${o.px}" height="${o.px}" viewBox="0 0 18 18">${u < 0 ? goc[s] : K.ve[s].replaceAll("ID", "k" + id++)}</svg>`;
          if (u < 0) continue;
          const v = c.firstElementChild as SVGSVGElement;
          if (u === 0) continue;
          playKeyframes(v, K.spec);
          for (const a of v.getAnimations({ subtree: true })) { a.pause(); a.currentTime = Math.min(u * K.spec.dur, K.spec.dur - 0.5); }
        }
      }
    };
  }, { K: { spec: K.spec, ve: K.ve }, goc, STYLES });
  await p.setViewportSize({ width: 1212, height: 808 });
  await p.evaluate("ve({px:95,pad:3,cot:12,at:Array.from({length:24},(_,i)=>i/23)})");
  await p.screenshot({ path: `${out}/${n}.png` });
  const nho: Buffer[] = [];
  await p.setViewportSize({ width: 12 * 26, height: 4 * 26 });
  for (const [px, toi] of [[16, 0], [16, 1], [20, 0], [20, 1]]) {
    await p.evaluate(`ve({px:${px},pad:${(26 - px) / 2},at:[0,.08,.16,.25,.34,.42,.5,.58,.65,.72,.82,1]});document.head.innerHTML='${toi ? "<style>body{background:#0a0a0a!important;color:#fafafa!important}.o>svg{background:none!important}</style>" : ""}'`);
    nho.push(await p.screenshot());
  }
  await sharp({ create: { width: 624, height: 208, channels: 3, background: "#fff" } }).composite(nho.map((input, i) => ({ input, left: (i % 2) * 312, top: i > 1 ? 104 : 0 }))).png().toBuffer().then((f: Buffer) => sharp(f).resize({ width: 1248, kernel: "nearest" }).png().toFile(`${out}/${n}-nho.png`));
  await p.evaluate("document.head.innerHTML=''");
  // Cỡ thật 24 px, phóng to 2 lần để đọc: động tác phải nhận ra được ở cỡ này
  await p.setViewportSize({ width: 12 * 30, height: 4 * 30 });
  await p.evaluate("ve({px:24,pad:3,at:[0,.08,.16,.25,.34,.42,.5,.58,.65,.72,.82,1]})");
  await sharp(await p.screenshot()).resize({ width: 720, kernel: "nearest" }).png().toFile(`${out}/${n}-24.png`);
  const px = 54, pad = 18, w = px + 2 * pad;
  await p.setViewportSize({ width: w * (N + 2), height: w * 4 });
  await p.evaluate(`ve({px:${px},pad:${pad},goc:true,at:Array.from({length:${N + 1}},(_,i)=>i/${N})})`);
  const { data, info } = await sharp(await p.screenshot()).greyscale().raw().toBuffer({ resolveWithObject: true });
  const at = (x: number, y: number) => 255 - data[y * info.width + x];
  STYLES.forEach((s, j) => {
    for (const i of [1, N + 1]) { let d = 0; for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) if (Math.abs(at(x, j * w + y) - at(i * w + x, j * w + y)) > 40) d++; if (d > 12) { bad++; console.log(`${n} ${s}: ${i === 1 ? "hình nghỉ" : "khung cuối"} lệch hình gốc ${d} điểm ảnh`); } }
    let ink = 0, k = 0;
    for (let i = 2; i < N + 2; i++) { let q = 0; for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) if (x < pad || y < pad || x >= pad + px || y >= pad + px) q += at(i * w + x, j * w + y) / 255; if (q > ink) { ink = q; k = i - 1; } }
    if (ink > 1.5) { bad++; console.log(`${n} ${s}: vượt khung ở ${Math.round((k / N) * K.spec.dur)} ms (mực ${ink.toFixed(1)})`); }
  });
  // Chạy lại giữa chừng, chạy xong, giảm chuyển động
  const chay = async (giam: boolean) => p.evaluate(async ({ K, STYLES, giam }: { K: { spec: KeyframeSpec; ve: Record<string, string> }; STYLES: string[]; giam: boolean }) => {
    const { playKeyframes } = await import("/motion-runtime.js" as string) as typeof import("../../src/lib/motion-runtime.ts");
    document.body.innerHTML = STYLES.map((s) => `<svg width="180" height="180" viewBox="0 0 18 18">${K.ve[s].replaceAll("ID", "r" + s)}</svg>`).join("");
    const vs = Array.from(document.querySelectorAll("svg")), an = (v: Element) => v.getAnimations({ subtree: true });
    const dang = (v: Element) => Array.from(v.querySelectorAll("[data-part]")).flatMap((e) => { const m = new DOMMatrix(getComputedStyle(e).transform); return [m.a, m.b, m.c, m.d, m.e, m.f]; });
    vs.forEach((v) => playKeyframes(v, K.spec));
    if (giam) return vs.some((v) => an(v).length) ? ["vẫn chạy khi máy giảm chuyển động"] : [];
    await new Promise((r) => setTimeout(r, K.spec.dur * 0.45));
    const loi: string[] = [];
    vs.forEach((v, i) => { const a = dang(v); playKeyframes(v, K.spec); an(v).forEach((x) => { x.pause(); x.currentTime = 0; }); const b = dang(v); if (a.some((x, k) => Math.abs(x - b[k]) > 0.05)) loi.push(`${STYLES[i]}: giật khi rê chuột lại`); an(v).forEach((x) => x.play()); });
    await new Promise((r) => setTimeout(r, K.spec.dur + 300));
    vs.forEach((v, i) => { if (an(v).length || Array.from(v.querySelectorAll("[data-part]")).some((e) => getComputedStyle(e).transform !== "none")) loi.push(`${STYLES[i]}: chạy xong chưa về hình nghỉ`); });
    return loi;
  }, { K: { spec: K.spec, ve: K.ve }, STYLES, giam });
  const loi = await chay(false);
  await p.emulateMedia({ reducedMotion: "reduce" });
  for (const x of [...loi, ...await chay(true)]) { bad++; console.log(`${n} ${x}`); }
  await p.close();
}));
await b.close(); srv.close();
console.log(bad ? `${bad} lỗi` : "đạt");
