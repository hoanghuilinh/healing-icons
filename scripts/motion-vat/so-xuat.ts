// So chuyển động mới (motion/ky, motion/ky-td) giữa web, SVG động và Lottie theo điểm ảnh, không cần build.
//   node --experimental-strip-types scripts/motion-vat/so-xuat.ts <tên,tên> [--tu-do] [--styles outline,fill] [--times 12] [--anh <thư mục>] [--nguong 10]
//   --ngau 40 [--hat 7]: thêm 40 icon ngẫu nhiên (cùng số hạt thì cùng danh sách). --anh: lưu ảnh ca SVG lệch quá 1% hoặc Lottie quá ngưỡng.
// Bốn hàng mỗi ảnh: web (playKeyframes), SVG động tạo ở trình duyệt (animatedSvg), SVG động tạo lúc build (staticAnimatedSvg), Lottie.
// Bản tự do (--tu-do): không có hàng Lottie (Lottie dùng bản trong khung), chừa lề 5 đơn vị để thấy phần tràn.
// npm run motion:verify gọi soXuat với vài icon cố định.
import { createServer } from "node:http";
import { mkdirSync, readdirSync, readFileSync } from "node:fs";
import nodeModule, { createRequire } from "node:module";
import path from "node:path";
import sharp from "sharp";
import type { KeyframeSpec } from "../../src/lib/motion-core.ts";
import { lottieOf } from "../../src/lib/motion-lottie.ts";
import { staticAnimatedSvg } from "../lib/animated-svg.ts";
// Kiểu của @types/node trong repo chưa có hàm này (Node 22.13 trở lên đã có).
const { stripTypeScriptTypes } = nodeModule as unknown as { stripTypeScriptTypes: (s: string) => string };
const ROOT = path.resolve(import.meta.dirname, "../..");
const STYLES = ["outline", "outline-duo", "fill", "fill-duo"];
/** Lệch tối đa của SVG động so với web (phần diện tích hình). */
export const MAX_SVG = 0.01;

export type Art = { spec: KeyframeSpec; ve: Record<string, string> };
export const artOf = async (name: string, free = false): Promise<Art> => (await import(path.join(ROOT, free ? "motion/ky-td" : "motion/ky", `${name}.mjs`))).default;

// Hai module của website cần dữ liệu đã build: thay bằng bản rỗng, phần chuyển động vẫn là mã thật.
const STUB: Record<string, string> = {
  "motion-keyframes": 'export * from "./motion-runtime.js"; export const loadKeyframes = async () => ({});',
  "motion-play": "export const specFor = () => null;",
};
const js = (f: string) => STUB[f] ?? stripTypeScriptTypes(readFileSync(path.join(ROOT, "src/lib", `${f}.ts`), "utf8")).replace(/from "\.\/([a-z-]+)(\.ts)?"/g, 'from "./$1.js"');

type Page = { goto(u: string): Promise<unknown>; addScriptTag(o: object): Promise<unknown>; setViewportSize(o: object): Promise<void>; evaluate<A, R>(f: (a: A) => R, a: A): Promise<Awaited<R>>; screenshot(): Promise<Buffer>; close(): Promise<void> };
type Browser = { newPage(): Promise<Page> };

/** Mở trang có sẵn playKeyframes, animatedSvg và lottie-web. */
export async function openPage(browser: Browser) {
  const server = createServer((q, r) => {
    const m = /^\/([a-z-]+)\.js$/.exec(q.url ?? "");
    r.setHeader("content-type", m ? "text/javascript" : "text/html");
    r.end(m ? js(m[1]) : "<!doctype html><body>");
  });
  await new Promise<void>((d) => server.listen(0, d));
  const page = await browser.newPage();
  await page.goto(`http://localhost:${(server.address() as { port: number }).port}/`);
  await page.addScriptTag({ content: readFileSync(path.join(ROOT, "node_modules/lottie-web/build/player/lottie_light.min.js"), "utf8") });
  return { page, close: async () => { await page.close(); server.close(); } };
}

export type Row = { worst: number; at: number };
/** So một icon ở một style, n thời điểm đều nhau trong lượt và một thời điểm lúc nghỉ. */
export async function soXuat(page: Page, art: Art, style: string, { times: n = 12, free = false } = {}) {
  const { spec } = art, body = art.ve[style], U = 4, PAD = free ? 5 * U : 0, C = 24 * U + 2 * PAD + 4;
  const times = [...Array.from({ length: n }, (_, i) => (spec.dur * (i + 0.37)) / n), spec.dur + 300];
  const built = times.map((_, i) => staticAnimatedSvg(body, spec, { cls: `b${i}`, trigger: "loop", free }));
  const json = free ? null : JSON.stringify(lottieOf(body, spec, { name: style, color: "#000000", loop: true }));
  const rows = free ? 3 : 4;
  await page.setViewportSize({ width: C * times.length, height: C * rows });
  await page.evaluate(async ({ body, spec, times, built, json, free, C, PAD, U }) => {
    const [{ playKeyframes }, { animatedSvg }] = (await Promise.all(["/motion-runtime.js", "/motion-export.js"].map((f) => import(f)))) as [typeof import("../../src/lib/motion-runtime.ts"), typeof import("../../src/lib/motion-export.ts")];
    const lottie = (window as unknown as { lottie: { destroy(): void; loadAnimation(o: object): { goToAndStop(f: number, isFrame: boolean): void } } }).lottie;
    lottie.destroy();
    document.body.innerHTML = `<style>body{margin:0;background:#fff;color:#000}.o{position:absolute;width:${24 * U}px;height:${24 * U}px}.o>svg{display:block;width:100%;height:100%}</style>`;
    const cell = (i: number, row: number, html: string) => {
      const o = document.createElement("div");
      o.className = "o";
      o.style.cssText = `left:${i * C + PAD + 2}px;top:${row * C + PAD + 2}px`;
      o.innerHTML = html;
      document.body.append(o);
      return o;
    };
    times.forEach((t, i) => {
      const web = cell(i, 0, `<svg viewBox="0 0 24 24"${free ? ' style="overflow:visible"' : ""}>${body.replaceAll("ID", `w${i}-`)}</svg>`).firstElementChild as SVGSVGElement;
      playKeyframes(web, spec);
      cell(i, 1, animatedSvg(body, spec, { id: `d${i}`, trigger: "loop", free }));
      cell(i, 2, built[i]);
      if (json) lottie.loadAnimation({ container: cell(i, 3, ""), renderer: "svg", loop: false, autoplay: false, animationData: JSON.parse(json) }).goToAndStop((t / 1000) * 60, true);
      for (const a of document.getAnimations()) if (a.playState === "running") { a.pause(); a.currentTime = t; }
    });
    // Đóng băng dáng rồi bỏ hoạt cảnh: trình duyệt vẽ phần đang có hoạt cảnh ở lớp riêng, răng cưa khác đi 1 đến 2% dù dáng y hệt.
    const all = document.getAnimations(), pose = new Map<SVGElement, string[]>();
    for (const a of all) {
      const el = (a.effect as KeyframeEffect).target as SVGElement, s = getComputedStyle(el);
      pose.set(el, [s.transform, s.opacity, s.strokeDashoffset]);
    }
    for (const a of all) { a.oncancel = null; a.onfinish = null; a.cancel(); }
    for (const [el, [transform, opacity, strokeDashoffset]] of pose) Object.assign(el.style, { animation: "none", transform, opacity, strokeDashoffset });
  }, { body, spec, times, built, json, free, C, PAD, U });
  const shot = await page.screenshot();
  const { data, info } = await sharp(shot).greyscale().raw().toBuffer({ resolveWithObject: true });
  const res: Row[] = Array.from({ length: rows - 1 }, () => ({ worst: 0, at: 0 }));
  const count = times.map((_, i) => {
    let ink = 0;
    const bad = res.map(() => 0);
    for (let y = 0; y < C; y++) for (let x = i * C; x < (i + 1) * C; x++) {
      const a = data[y * info.width + x];
      if (a < 215) ink++;
      bad.forEach((_, r) => { if (Math.abs(a - data[((r + 1) * C + y) * info.width + x]) > 48) bad[r]++; });
    }
    return { ink, bad };
  });
  // Chia cho lượng mực của khung đó, ít nhất nửa lượng mực lớn nhất: lúc hình gần như biến mất, vài điểm ảnh không thành phần trăm lớn.
  const half = Math.max(1, ...count.map((c) => c.ink)) / 2;
  count.forEach(({ ink, bad }, i) => bad.forEach((b, r) => { const w = b / Math.max(ink, half); if (w > res[r].worst) res[r] = { worst: w, at: Math.round(times[i]) }; }));
  return { dom: res[0], built: res[1], lottie: res[2] as Row | undefined, shot };
}

if (process.argv[1] === import.meta.filename) {
  const argv = process.argv.slice(2), opt = (k: string) => { const i = argv.indexOf(k); return i < 0 ? undefined : argv[i + 1]; };
  const free = argv.includes("--tu-do"), dir = opt("--anh"), limit = Number(opt("--nguong") ?? 10) / 100;
  const names = argv[0] && !argv[0].startsWith("--") ? argv[0].split(",") : [];
  if (opt("--ngau")) {
    const all = readdirSync(path.join(ROOT, free ? "motion/ky-td" : "motion/ky")).filter((f) => /^[a-z].*\.mjs$/.test(f)).map((f) => f.slice(0, -4));
    const total = Math.min(all.length, names.length + Number(opt("--ngau")));
    for (let h = Number(opt("--hat") ?? 1); names.length < total; ) {
      h = (Math.imul(h, 1103515245) + 12345) & 0x7fffffff;
      const n = all[(h >> 8) % all.length];
      if (!names.includes(n)) names.push(n);
    }
  }
  if (!names.length) { console.error("Dùng: node --experimental-strip-types scripts/motion-vat/so-xuat.ts <tên,tên> [--tu-do] [--styles ...] [--times 12] [--anh <thư mục>] [--ngau 40]"); process.exit(1); }
  if (dir) mkdirSync(dir, { recursive: true });
  const browser = await createRequire(import.meta.url)("playwright").chromium.launch();
  const { page, close } = await openPage(browser);
  const lot: number[] = [];
  let bad = 0, worst = 0;
  const pc = (r?: Row) => (r ? `${(r.worst * 100).toFixed(1)}%${r.worst ? ` lúc ${r.at} ms` : ""}` : "không có");
  for (const name of names) {
    const art = await artOf(name, free);
    for (const style of opt("--styles")?.split(",") ?? STYLES) {
      const r = await soXuat(page, art, style, { times: Number(opt("--times") ?? 12), free });
      const svg = Math.max(r.dom.worst, r.built.worst);
      worst = Math.max(worst, svg);
      if (r.lottie) lot.push(r.lottie.worst);
      if (svg > MAX_SVG) bad++;
      console.log(`${svg > MAX_SVG ? "LỆCH " : ""}${name} ${style}: SVG ${pc(r.dom)}, SVG lúc build ${pc(r.built)}, Lottie ${pc(r.lottie)}`);
      if (dir && (svg > MAX_SVG || (r.lottie?.worst ?? 0) > limit)) await sharp(r.shot).toFile(path.join(dir, `${name}-${style}${free ? "-td" : ""}.png`));
    }
  }
  await close();
  await browser.close();
  lot.sort((a, b) => a - b);
  console.log(`SVG động lệch nhiều nhất ${(worst * 100).toFixed(2)}%, ${bad} ca quá 1%` + (lot.length ? `; Lottie trung vị ${(lot[lot.length >> 1] * 100).toFixed(1)}%, nhiều nhất ${(lot.at(-1)! * 100).toFixed(1)}%` : ""));
  process.exit(bad ? 1 : 0);
}
