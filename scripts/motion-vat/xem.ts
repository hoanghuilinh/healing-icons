// Xem và kiểm icon làm kỹ (motion/ky/<tên>.mjs) bằng đúng engine của web.
//   npm run motion:ky -- <tên,tên> <thư mục ảnh> [--tu-do]      (--tu-do: bản không giới hạn khung ở motion/ky-td)
// Ảnh: <tên>.png (24 khung x 4 style, mỗi style 2 hàng), <tên>-24.png (12 khung ở 24 px), <tên>-nho.png (16 và 20 px, nền sáng rồi tối).
// và <tên>-mau.png (outline, fill một màu như mặc định trên web: phần màu 2 trùng màu chính).
// Đo ở cả 4 style: hình nghỉ và khung cuối trùng hình gốc; không ra ngoài 24 x 24; không nhảy hình giữa hai khung;
// không hở sọc ở chỗ nối hai mảng (cỡ 16, 20, 24, 48 px); rê chuột lại ở 19 thời điểm không giật, không văng khỏi khung; chạy xong sạch; đứng yên khi máy giảm chuyển động.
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
const ROOT = path.resolve(import.meta.dirname, "../.."), TD = process.argv.includes("--tu-do"), [names, out] = process.argv.slice(2).filter((x) => x !== "--tu-do");
if (!names || !out || !path.isAbsolute(out)) { console.error("Dùng: npm run motion:ky -- <tên,tên> <thư mục ảnh, đường dẫn tuyệt đối>"); process.exit(1); }
const STYLES = ["outline", "outline-duo", "fill", "fill-duo"];
const js = (f: string) => stripTypeScriptTypes(readFileSync(path.join(ROOT, "src/lib", f + ".ts"), "utf8")).replace(/from "\.\/([a-z-]+)(\.ts)?"/g, 'from "./$1.js"').replace(/import SPRINGS from .*;/, "const SPRINGS={};");
const srv = http.createServer((q, r) => { const m = /\/(motion-[a-z]+)\.js/.exec(q.url!); r.setHeader("content-type", m ? "text/javascript" : "text/html"); r.end(m ? js(m[1]) : "<!doctype html><body style='margin:0'>"); });
await new Promise<void>((d) => srv.listen(0, d));
const b = await chromium.launch({ args: ["--force-gpu-mem-available-mb=2048"] });
let bad = 0;
await Promise.all(names.split(",").map(async (n) => {
  const { default: K } = await import(path.join(ROOT, TD ? "motion/ky-td" : "motion/ky", n + ".mjs"));
  // Nhịp: góc quay và mức co giãn lớn nhất giữa hai khung 60 fps. Quá ngưỡng thì trông như nhảy hình.
  for (const [ten, bp] of Object.entries({ root: K.spec.root, ...K.spec.parts } as NonNullable<KeyframeSpec["parts"]>)) {
    if (!bp) continue;
    let r = 0, sc = 0;
    for (let t = 0; t < K.spec.dur; t += 1000 / 60) { const x = stateAt(bp, t), y = stateAt(bp, t + 1000 / 60); if ((x.op ?? 1) < 0.02) continue; /* đang ẩn */ r = Math.max(r, Math.abs(y.r - x.r)); sc = Math.max(sc, Math.abs(y.sy - x.sy), Math.abs(y.sx - x.sx)); }
    if (r > 21 || sc > 0.7) { bad++; console.log(`${n} ${ten}: nhảy hình, mỗi khung quay ${r.toFixed(1)} độ, co giãn ${sc.toFixed(2)}`); }
  }
  const p = await b.newPage({ viewport: { width: 1212, height: 420 } });
  p.on("pageerror", (e: Error) => console.log(n, e.message));
  await p.goto(`http://localhost:${(srv.address() as { port: number }).port}/`);
  const goc = Object.fromEntries(STYLES.map((s) => [s, normalizeSvg(readFileSync(path.join(ROOT, "icons", s, categoryOf.get(n)!, n + ".svg"), "utf8"), n).body]));
  // Đo: mỗi khung vẽ có lề 8 đơn vị; 40 khung mỗi style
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
          c.innerHTML = `<svg width="${o.px}" height="${o.px}" viewBox="0 0 24 24">${u < 0 ? goc[s] : K.ve[s].replaceAll("ID", "k" + id++)}</svg>`;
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
  await p.evaluate(`ve({${TD ? "px:57,pad:22" : "px:95,pad:3"},cot:12,at:Array.from({length:24},(_,i)=>i/23)})`);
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
  // Một màu: mặc định trên web, chỗ dễ dính thành khối đặc nhất
  await p.setViewportSize({ width: 1212, height: 808 });
  await p.evaluate(`ve({${TD ? "px:57,pad:22" : "px:95,pad:3"},cot:12,at:Array.from({length:24},(_,i)=>i/23)});document.head.innerHTML='<style>svg{--hi-c2:currentColor!important}</style>'`);
  await sharp(await p.screenshot()).toBuffer().then(async (f: Buffer) => sharp({ create: { width: 1212, height: 404, channels: 3, background: "#fff" } }).composite([{ input: await sharp(f).extract({ left: 0, top: 0, width: 1212, height: 202 }).toBuffer(), left: 0, top: 0 }, { input: await sharp(f).extract({ left: 0, top: 404, width: 1212, height: 202 }).toBuffer(), left: 0, top: 202 }]).png().toFile(`${out}/${n}-mau.png`));
  await p.evaluate("document.head.innerHTML=''");
  const px = 72, pad = TD ? 36 : 24, w = px + 2 * pad; // 3 điểm ảnh mỗi đơn vị: số lẻ thì mép nhoè khác nhau, báo lệch sai
  await p.setViewportSize({ width: w * (N + 2), height: w * 4 });
  await p.evaluate(`ve({px:${px},pad:${pad},goc:true,at:Array.from({length:${N + 1}},(_,i)=>i/${N})})`);
  const { data, info } = await sharp(await p.screenshot()).greyscale().raw().toBuffer({ resolveWithObject: true });
  const at = (x: number, y: number) => 255 - data[y * info.width + x];
  // deu: hình đều (sao 5 cánh) kết thúc ở một bước lặp, trùng hình gốc nhưng răng cưa mép khác đi: cho lệch tối đa 0,2 đơn vị ở mép.
  const nguong = (i: number) => (Object.values(K.spec.parts as Record<string, { deu?: string }>).some((x) => x.deu) && i > 1 ? 115 : 40);
  // Ngưỡng 21, 2,7 và 0,86 ở dưới là 12, 1,5 và 0,6 của khung 18 nhân theo diện tích điểm ảnh (54 thành 72, 40 thành 48).
  // Bản tự do: được ra ngoài khung, nhưng không quá 4 đơn vị mỗi phía (Linh chốt 31/12/2026).
  if (TD) STYLES.forEach((s, j) => {
    let xa = 0, k = 0;
    for (let i = 2; i < N + 2; i++) for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) { const q = Math.max(pad - x, pad - y, x - pad - px + 1, y - pad - px + 1); if (q > xa && at(i * w + x, j * w + y) > 60) { xa = q; k = i - 1; } }
    console.log(`${n} ${s}: ra ngoài khung nhiều nhất ${(xa / 3).toFixed(1)} đơn vị lúc ${Math.round((k / N) * K.spec.dur)} ms`);
    if (xa > 12) { bad++; console.log(`${n} ${s}: quá 4 đơn vị`); }
  });
  STYLES.forEach((s, j) => {
    for (const i of [1, N + 1]) { let d = 0; for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) if (Math.abs(at(x, j * w + y) - at(i * w + x, j * w + y)) > nguong(i)) d++; if (d > 21) { bad++; console.log(`${n} ${s}: ${i === 1 ? "hình nghỉ" : "khung cuối"} lệch hình gốc ${d} điểm ảnh`); } }
    let ink = 0, k = 0;
    for (let i = 2; i < N + 2; i++) { let q = 0; for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) if (x < pad || y < pad || x >= pad + px || y >= pad + px) q += at(i * w + x, j * w + y) / 255; if (q > ink) { ink = q; k = i - 1; } }
    if (!TD && ink > 2.7) { bad++; console.log(`${n} ${s}: vượt khung ở ${Math.round((k / N) * K.spec.dur)} ms (mực ${ink.toFixed(1)})`); }
  });
  // Rê chuột lại ở 9 thời điểm (cột nhóm 9), xem 8 khung trong 140 ms nối dáng: không khung nào ra ngoài
  const LAI = Array.from({ length: 39 }, (_, i) => (i + 1) / 40), SAU = [20, 45, 70, 90, 110, 140, 180], OL = 56, LE = 4; // 48 điểm ảnh, 2 mỗi đơn vị
  await p.setViewportSize({ width: LAI.length * SAU.length * OL, height: OL });
  // Mỗi style một lượt: dựng cả 1.092 hình một trang thì icon nhiều mặt nạ (page-2) làm sập trình duyệt.
  const dong: Buffer[] = [];
  for (let j = 0; j < STYLES.length; j++) {
  await p.evaluate(async ({ K, s, j, LAI, SAU, OL, LE }: { K: { spec: KeyframeSpec; ve: Record<string, string> }; s: string; j: number; LAI: number[]; SAU: number[]; OL: number; LE: number }) => {
    const { playKeyframes } = await import("/motion-runtime.js" as string) as typeof import("../../src/lib/motion-runtime.ts");
    document.body.innerHTML = "<style>div{position:absolute;padding:" + LE + "px}svg{display:block;overflow:visible;color:#000}</style>" + LAI.flatMap((_, a) => SAU.map((_, c) => `<div style="left:${(a * SAU.length + c) * OL}px;top:0px"><svg data-a="${a}" data-c="${c}" width="${OL - 2 * LE}" height="${OL - 2 * LE}" viewBox="0 0 24 24">${K.ve[s].replaceAll("ID", `l${j}_${a}_${c}`)}</svg></div>`)).join("");
    document.querySelectorAll("svg").forEach((v) => {
      const an = () => v.getAnimations({ subtree: true });
      playKeyframes(v, K.spec); an().forEach((x) => (x.currentTime = LAI[+v.dataset.a!] * K.spec.dur));
      playKeyframes(v, K.spec); an().forEach((x) => { x.pause(); x.currentTime = (K.spec.tron ? LAI[+v.dataset.a!] * K.spec.dur : 0) + SAU[+v.dataset.c!]; });
    });
  }, { K: { spec: K.spec, ve: K.ve }, s: STYLES[j], j, LAI, SAU, OL, LE });
  dong.push(await p.screenshot());
  }
  const lai = await sharp({ create: { width: LAI.length * SAU.length * OL, height: 4 * OL, channels: 3, background: "#fff" } }).composite(dong.map((input, j) => ({ input, left: 0, top: j * OL }))).png().toBuffer();
  await sharp(lai).toFile(`${out}/${n}-lai.png`);
  const L = await sharp(lai).greyscale().raw().toBuffer({ resolveWithObject: true });
  for (let j = 0; j < 4; j++) for (let a = 0; a < LAI.length; a++) {
    let q = 0;
    for (let c = 0; c < SAU.length; c++) { let m = 0; for (let y = 0; y < OL; y++) for (let x = 0; x < OL; x++) if (x < LE || y < LE || x >= OL - LE || y >= OL - LE) m += (255 - L.data[(j * OL + y) * L.info.width + (a * SAU.length + c) * OL + x]) / 255; q = Math.max(q, m); }
    if (!TD && q > 0.86) { bad++; console.log(`${n} ${STYLES[j]}: rê chuột lại lúc ${Math.round(LAI[a] * K.spec.dur)} ms thì văng khỏi khung (mực ${q.toFixed(1)})`); }
  }
  // Chạy lại giữa chừng, chạy xong, giảm chuyển động
  const chay = async (giam: boolean) => p.evaluate(async ({ K, STYLES, giam }: { K: { spec: KeyframeSpec; ve: Record<string, string> }; STYLES: string[]; giam: boolean }) => {
    const { playKeyframes } = await import("/motion-runtime.js" as string) as typeof import("../../src/lib/motion-runtime.ts");
    document.body.innerHTML = STYLES.map((s) => `<svg width="180" height="180" viewBox="0 0 24 24">${K.ve[s].replaceAll("ID", "r" + s)}</svg>`).join("");
    const vs = Array.from(document.querySelectorAll("svg")), an = (v: Element) => v.getAnimations({ subtree: true });
    const dang = (v: Element) => Array.from(v.querySelectorAll("[data-part]")).flatMap((e) => { const m = new DOMMatrix(getComputedStyle(e).transform); return [m.a, m.b, m.c, m.d, m.e, m.f]; });
    // Hình đều: dáng quay thêm n bước quanh tâm thì mắt không thấy khác, nên so với bước gần nhất.
    const buoc = (v: Element, a: number[], n: number) => Array.from(v.querySelectorAll("[data-part]")).flatMap((e, i) => { const q = K.spec.parts?.[e.getAttribute("data-part")!], [, x, y] = (q?.o ?? "").split(" ").map(Number); if (!q?.deu) return a.slice(i * 6, i * 6 + 6); const m = new DOMMatrix(a.slice(i * 6, i * 6 + 6)).translate(x, y).rotate(+q.deu * n).translate(-x, -y); return [m.a, m.b, m.c, m.d, m.e, m.f]; });
    vs.forEach((v) => playKeyframes(v, K.spec));
    if (giam) return vs.some((v) => an(v).length) ? ["vẫn chạy khi máy giảm chuyển động"] : [];
    await new Promise((r) => setTimeout(r, K.spec.dur * 0.45));
    const loi: string[] = [];
    vs.forEach((v, i) => { if (K.spec.tron) { const t = an(v)[0], n = an(v).length, c = +t.currentTime!; playKeyframes(v, K.spec); if (an(v)[0] !== t || an(v).length !== n || +t.currentTime! < c) loi.push(`${STYLES[i]}: rê chuột lại không chạy nốt lượt`); return; } const a = dang(v); playKeyframes(v, K.spec); an(v).forEach((x) => { x.pause(); x.currentTime = 0; }); const b = dang(v); if ([0, 1, -1, 2, -2].every((n) => buoc(v, a, n).some((x, k) => Math.abs(x - b[k]) > 0.05))) loi.push(`${STYLES[i]}: giật khi rê chuột lại`); an(v).forEach((x) => x.play()); });
    // Máy bận thì hoạt cảnh kết thúc trễ: chờ thêm tối đa 2 giây.
    await new Promise((r) => setTimeout(r, K.spec.dur + 300));
    for (let k = 0; k < 20 && vs.some((v) => an(v).length); k++) await new Promise((r) => setTimeout(r, 100));
    vs.forEach((v, i) => { if (an(v).length || Array.from(v.querySelectorAll("[data-part]")).some((e) => getComputedStyle(e).transform !== "none")) loi.push(`${STYLES[i]}: chạy xong chưa về hình nghỉ`); });
    return loi;
  }, { K: { spec: K.spec, ve: K.ve }, STYLES, giam });
  const loi = await chay(false);
  await p.emulateMedia({ reducedMotion: "reduce" });
  for (const x of [...loi, ...await chay(true)]) { bad++; console.log(`${n} ${x}`); }
  await p.close();
  // Sọc hở: so hình ở màn hình thường với chính nó vẽ nét gấp 5 lần, chỉ xét điểm nằm hẳn trong vùng đồng màu.
  // Vài khung giữa lúc lật thì mắt không thấy, nên chỉ báo khi lệch trên 18/255 và kéo dài từ 6 khung (trong 30) trở lên.
  const Z = 5, F = 30, O = 52, CO = [16, 20, 24, 48], H = STYLES.length * CO.length;
  const [thuong, net] = await Promise.all([1, Z].map(async (dpr) => {
    const c = await b.newContext({ viewport: { width: F * O, height: H * O }, deviceScaleFactor: dpr }), q = await c.newPage();
    await q.goto(`http://localhost:${(srv.address() as { port: number }).port}/`);
    await q.evaluate(async ({ K, STYLES, CO, F, O }: { K: { spec: KeyframeSpec; ve: Record<string, string> }; STYLES: string[]; CO: number[]; F: number; O: number }) => {
      const { playKeyframes } = await import("/motion-runtime.js" as string) as typeof import("../../src/lib/motion-runtime.ts");
      document.body.innerHTML = "<style>div{position:absolute}svg{display:block;color:#000;--hi-c2:#000}</style>" + STYLES.flatMap((s) => CO.map((px) => [s, px] as const)).map(([s, px], j) => Array.from({ length: F }, (_, i) => `<div style="left:${i * O + 2}px;top:${j * O + 2}px"><svg data-i="${i}" width="${px}" height="${px}" viewBox="0 0 24 24">${K.ve[s].replaceAll("ID", `s${j}_${i}`)}</svg></div>`).join("")).join("");
      document.querySelectorAll("svg").forEach((v) => { const i = +v.dataset.i!; if (!i) return; playKeyframes(v, K.spec); for (const a of v.getAnimations({ subtree: true })) { a.pause(); a.currentTime = Math.min((K.spec.dur * i) / (F - 1), K.spec.dur - 0.5); } });
    }, { K: { spec: K.spec, ve: K.ve }, STYLES, CO, F, O });
    const r = await sharp(await q.screenshot()).greyscale().raw().toBuffer({ resolveWithObject: true });
    await c.close();
    return r as { data: Buffer; info: { width: number; height: number } };
  }));
  const W = thuong.info.width, that = new Float32Array(W * thuong.info.height);
  for (let i = 0; i < net.data.length; i++) that[Math.floor(i / net.info.width / Z) * W + Math.floor((i % net.info.width) / Z)] += net.data[i] / (Z * Z);
  for (let j = 0; j < H; j++) {
    let nang = 0, khung = 0;
    for (let i = 0; i < F; i++) {
      let m = 0;
      for (let y = j * O + 1; y < j * O + O - 1; y++) for (let x = i * O + 1; x < i * O + O - 1; x++) {
        let lo = 255, hi = 0;
        for (const k of [-W - 1, -W, -W + 1, -1, 0, 1, W - 1, W, W + 1]) { const v = that[y * W + x + k]; lo = Math.min(lo, v); hi = Math.max(hi, v); }
        if (hi - lo <= 3 && lo < 250) m = Math.max(m, Math.abs(thuong.data[y * W + x] - that[y * W + x]));
      }
      // Cỡ lớn: đường mảnh 1 đến 2 điểm (ở nét gấp 5) kẹp giữa hai vùng cùng màu là hai mảng chỉ chạm mép nhau.
      if (CO[j % CO.length] === 48) {
        const w = net.info.width, g = net.data;
        const vet = (k: number, b: number) => { const t = g[k - 2 * b], d = g[k + 2 * b]; return t < 235 && Math.abs(t - d) < 4 && Math.abs(t - g[k - 3 * b]) < 4 && Math.abs(d - g[k + 3 * b]) < 4 && Math.abs(g[k] - t) > 12; };
        // Đoạn liền dài nhất theo hàng hoặc cột: mũi nhọn của khe thật chỉ dài vài điểm, vệt hở thì dài.
        let dem = 0;
        for (const [b, buoc] of [[w, 1], [1, w]]) for (let u = 1; u < (O - 2) * Z; u++) { let dai = 0; for (let v = Z; v < (O - 1) * Z; v++) { const k = buoc === 1 ? (j * O * Z + Z + u) * w + i * O * Z + v : (j * O * Z + v) * w + i * O * Z + Z + u; dai = vet(k, b) ? dai + 1 : 0; dem = Math.max(dem, dai); } }
        if (dem > 20) m = Math.max(m, 99); // đo thử: vệt hở 38 đến 41 điểm, khe thật dài nhất 15
      }
      if (m > 18) khung++;
      nang = Math.max(nang, m);
    }
    if (khung >= 6) { bad++; console.log(`${n} ${STYLES[Math.floor(j / CO.length)]} ${CO[j % CO.length]}px: hở sọc ở chỗ nối, lệch ${nang.toFixed(0)}/255, ${khung}/${F} khung`); }
  }
}));
await b.close(); srv.close();
console.log(bad ? `${bad} lỗi` : "đạt");
