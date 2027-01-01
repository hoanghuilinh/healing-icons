// Kiểm tra chuyển động trên bản build (out/): ba nơi chạy cùng dữ liệu phải ra cùng hình.
//   1. Web (playKeyframes, Web Animations API) so với Animated SVG (CSS ở tab Animated): toạ độ 5 điểm của khung 24 x 24
//      và độ mờ của từng phần tử nhận chuyển động (cả phần nằm trong lớp gộp, mặt nạ), mỗi 37 ms. Lệch tối đa cho phép 0,05 đơn vị viewBox.
//   2. Lottie cố định (/lottie/, chạy bằng lottie-web) so với Animated SVG cố định (/svg-animated/): tỉ lệ điểm ảnh lệch
//      ở 8 thời điểm. Trung vị phải dưới 0,5%, từng file dưới 25% (lottie-web giữ độ dày nét khi phóng không đều: envelope).
//   3. Chuyển động mới (motion/ky, motion/ky-td, chưa nối vào web): web, SVG động, Lottie theo điểm ảnh (scripts/motion-vat/so-xuat.ts),
//      có lớp gộp, mặt nạ, chi tiết data-an, hình thay nhau từng khung. SVG động lệch dưới 1%, Lottie dưới 10%.
// Chạy song song 5 trang (3 trang phần 1, 2 trang phần 2) rồi một trang phần 3, khoảng 1 phút rưỡi.
// Chạy: npm run build rồi npm run motion:verify. Cần Playwright (có sẵn ở phiên cloud; máy riêng: npm i -g playwright
// rồi npx playwright install chromium).
import { createServer } from "node:http";
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import sharp from "sharp";
import { artOf, MAX_SVG, openPage, soXuat } from "./motion-vat/so-xuat.ts";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "out");
const STYLES = ["outline", "outline-duo", "fill", "fill-duo"];
// 12 icon có keyframe làm tay + vài icon dùng preset / keyframe tự sinh + 3 icon chép từng bộ phận từ Iconly.
// chart, code, layout-header: preset vẽ nét (draw) có nhịp phồng cuối, bắt lỗi luật CSS đè nhau.
// folder: nghiêng xiên (k); coffee, bottle, scooter-delivery, wine-glass: bộ phận đi theo (up), tách mảng; restaurant-menu: k + sx.
const WEB_ICONS = ["folder", "coffee", "bottle", "scooter-delivery", "wine-glass", "restaurant-menu", "bell", "star", "refresh", "map-pin", "trash", "circle-check", "paper-plane", "gear", "chart", "code", "layout-header", "arrow-back-to-up-left", "chat-bot", "fingerprint", "bottle", "sliders", "wifi", "battery", "xmark", "airplay", "text-align-justify", "arrow-down-to-line", "check-double", "loader-2", "loader-6", "fill-loader", "ai-loading", "loading-status", "code-commit", "volume-up"];
const LOTTIE_ICONS = [...WEB_ICONS, "apple", "arrow-rotate", "candy", "download", "envelope", "eye", "heart", "lock", "user"];
// trash: nháy đơn; bell, lock, folder, download: viết tay; page-2: nhiều mặt nạ; earth-alert, globe-lock: lớp gộp có transform; eye: lớp gộp trong mặt nạ;
// pen-nib: lớp gộp ba tầng; follow-obj-*: hình thay nhau từng khung; arrow-bold-down: nhóm data-an.
const KY_ICONS = ["trash", "bell", "lock", "folder", "download", "page-2", "earth-alert", "globe-lock", "eye", "pen-nib", "follow-obj-down", "follow-obj-right", "arrow-bold-down"];
const TD_ICONS = ["rocket", "earth-alert", "follow-obj-down", "trash"];
const MAX_LOTTIE_KY = 0.1;
const MAX_WEB = 0.05;
const MAX_LOTTIE_MEDIAN = 0.005;
const MAX_LOTTIE_ONE = 0.25;

if (!existsSync(path.join(OUT, "index.html"))) {
  console.error("Chưa có out/: chạy npm run build trước.");
  process.exit(1);
}

const TYPES: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".txt": "text/plain", ".woff2": "font/woff2" };
const server = createServer((req, res) => {
  let f = path.join(OUT, decodeURIComponent((req.url ?? "/").split("?")[0]));
  if (existsSync(f) && statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!existsSync(f)) f = path.join(OUT, "404.html");
  res.setHeader("Content-Type", TYPES[path.extname(f)] ?? "application/octet-stream");
  createReadStream(f).pipe(res);
});
await new Promise<void>((r) => server.listen(0, r));
const BASE = `http://localhost:${(server.address() as { port: number }).port}`;
const browser = await chromium.launch();
let failed = false;

// Chạy song song nhiều trang (10/12/2026): mỗi trang một phần danh sách icon; kết quả gộp lại như trước.
const split = <T,>(a: T[], n: number) => Array.from({ length: n }, (_, i) => a.filter((_, k) => k % n === i));

// 1. Web so với Animated SVG
async function webCheck(names: string[]) {
  const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  let worst = 0;
  for (const name of names) {
    await p.goto(`${BASE}/icons/${name}/`);
    await p.waitForSelector("text=Animated");
    for (const style of STYLES) {
      const radio = p.locator(`[role=radiogroup][aria-label=Style] [role=radio]`).nth(STYLES.indexOf(style));
      if (await radio.isDisabled()) continue;
      await radio.click();
      await p.getByRole("tab", { name: "Animated" }).click();
      await p.waitForTimeout(300);
      await p.getByRole("radio", { name: "Once" }).click();
      // Chờ lượt tự chạy khi đổi style kết thúc (đợi tới khi dừng hẳn, không đoán thời gian: icon dài 1,5 giây
      // từng làm CI chậm so lệch, arrow-down-to-line 16/12/2026).
      await p.waitForTimeout(300);
      await p.waitForFunction(() => {
        const svg = document.querySelector(".icon-tint [class*='py-6'] svg");
        return !!svg && svg.getAnimations({ subtree: true }).every((a) => a.playState !== "running");
      }, undefined, { timeout: 10000 });
      const code = await p.locator("[role=tabpanel]:not([data-state=inactive]) pre code").innerText();
      const err: number = await p.evaluate(async (code: string) => {
        const prev = document.querySelector(".icon-tint [class*='py-6'] svg") as SVGSVGElement;
        (document.querySelector("[aria-label='Play animation']") as HTMLElement).click();
        await new Promise((r) => setTimeout(r, 120));
        const host = document.createElement("div");
        host.style.cssText = "position:fixed;left:0;top:0;width:96px;height:96px";
        host.innerHTML = code.replace(/width="24" height="24"/, 'width="96" height="96"');
        document.body.appendChild(host);
        const exp = host.querySelector("svg")!;
        const rt = prev.getAnimations({ subtree: true });
        const ex = exp.getAnimations({ subtree: true });
        const dur = Math.max(...ex.map((a) => Number(a.effect!.getComputedTiming().endTime)));
        const mat = (el: Element) => {
          const t = getComputedStyle(el).transform;
          return new DOMMatrix(t === "none" ? undefined : t);
        };
        // Như movers ở src/lib/motion-runtime.ts.
        const movers = (p: Element): Element[] => Array.from(p.children).flatMap((c) => (c.matches("g[data-lop],mask") ? movers(c) : [c]));
        let w = 0;
        for (let t = 0; t <= dur; t += 37) {
          for (const a of [...rt, ...ex]) {
            a.pause();
            a.currentTime = t;
          }
          const a = movers(prev), b = movers(exp).filter((e) => e.tagName !== "style");
          if (a.length !== b.length) return 99;
          a.forEach((el, i) => {
            const m1 = mat(el), m2 = mat(b[i]);
            for (const [x, y] of [[0, 0], [24, 0], [0, 24], [24, 24], [12, 12]]) {
              const p1 = m1.transformPoint({ x, y }), p2 = m2.transformPoint({ x, y });
              w = Math.max(w, Math.hypot(p1.x - p2.x, p1.y - p2.y));
            }
            w = Math.max(w, Math.abs(+getComputedStyle(el).opacity - +getComputedStyle(b[i]).opacity) * 5);
          });
        }
        host.remove();
        return w;
      }, code);
      worst = Math.max(worst, err);
      if (err > MAX_WEB) {
        failed = true;
        console.log(`  LỆCH web / Animated SVG: ${name} ${style} ${err.toFixed(3)}`);
      }
    }
  }
  await p.close();
  return worst;
}

// 2. Lottie so với Animated SVG
const LW = readFileSync(path.join(ROOT, "node_modules/lottie-web/build/player/lottie_light.min.js"), "utf8");
async function lottieCheck(names: string[]) {
  const PX = 144;
  const p = await browser.newPage({ viewport: { width: 400, height: 200 } });
  await p.goto(`${BASE}/404.html`);
  await p.setContent(`<style>body{margin:0;background:#fff}#a,#b{position:absolute;top:0;width:${PX}px;height:${PX}px;color:#000}#a{left:0}#b{left:200px}#b svg{width:100%;height:100%}</style><div id=a></div><div id=b></div>`);
  await p.addScriptTag({ content: LW });
  const res: [string, number][] = [];
  for (const name of names) {
    for (const style of STYLES) {
      const lf = path.join(OUT, "lottie", style, `${name}.json`);
      if (!existsSync(lf)) continue;
      const svg = readFileSync(path.join(OUT, "svg-animated", style, `${name}.svg`), "utf8");
      await p.evaluate(({ json, svg }: { json: string; svg: string }) => {
        const w = window as unknown as { anim?: { destroy(): void }; lottie: { loadAnimation(o: object): unknown } };
        w.anim?.destroy();
        document.getElementById("a")!.innerHTML = "";
        w.anim = w.lottie.loadAnimation({ container: document.getElementById("a"), renderer: "svg", loop: false, autoplay: false, animationData: JSON.parse(json) }) as { destroy(): void };
        document.getElementById("b")!.innerHTML = svg;
      }, { json: readFileSync(lf, "utf8"), svg });
      let worst = 0;
      // Chia cho lượng mực lúc đứng yên (mốc cuối, đã lắng) chứ không phải mực của khung đó: khung icon lật qua mép
      // (envelope) chỉ còn một vạch mỏng, lệch vài pixel cũng thành phần trăm rất lớn.
      let rest = 0;
      for (const t of [680, 0, 90, 180, 270, 360, 450, 560]) {
        await p.evaluate((t: number) => {
          (window as unknown as { anim: { goToAndStop(f: number, isFrame: boolean): void } }).anim.goToAndStop((t / 1000) * 60, true);
          document.querySelector("#b svg")!.getAnimations({ subtree: true }).forEach((a) => {
            a.pause();
            a.currentTime = t;
          });
        }, t);
        const [ia, ib] = await Promise.all(["#a", "#b"].map(async (s) => sharp(await p.locator(s).screenshot()).greyscale().raw().toBuffer()));
        let ink = 0, bad = 0;
        for (let i = 0; i < ia.length; i++) {
          const A = 255 - ia[i], B = 255 - ib[i];
          if (A > 40 || B > 40) ink++;
          if (Math.abs(A - B) > 96) bad++;
        }
        if (t === 680) rest = ink;
        worst = Math.max(worst, bad / Math.max(1, ink, rest));
      }
      res.push([`${name} ${style}`, worst]);
      if (worst > MAX_LOTTIE_ONE) {
        failed = true;
        console.log(`  LỆCH Lottie / Animated SVG: ${name} ${style} ${(worst * 100).toFixed(1)}%`);
      }
    }
  }
  await p.close();
  return res;
}

const [webWorst, lottieRes] = await Promise.all([
  Promise.all(split(WEB_ICONS, 3).map(webCheck)).then((w) => Math.max(...w)),
  Promise.all(split(LOTTIE_ICONS, 2).map(lottieCheck)).then((r) => r.flat()),
]);
console.log(`1. Web so với Animated SVG: ${WEB_ICONS.length} icon x 4 style, lệch tối đa ${webWorst.toFixed(3)} (cho phép ${MAX_WEB})`);
{
  const res = lottieRes;
  const sorted = res.map((r) => r[1]).sort((a, b) => a - b);
  const median = sorted[sorted.length >> 1];
  if (median > MAX_LOTTIE_MEDIAN) failed = true;
  const top = [...res].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([c, w]) => `${c} ${(w * 100).toFixed(1)}%`).join(", ");
  console.log(`2. Lottie so với Animated SVG: ${res.length} file, trung vị ${(median * 100).toFixed(2)}% (cho phép ${MAX_LOTTIE_MEDIAN * 100}%), lệch nhiều nhất: ${top}`);
}

// 3. Chuyển động mới
{
  const { page, close } = await openPage(browser);
  let svg = 0, lot = 0;
  for (const [names, free] of [[KY_ICONS, false], [TD_ICONS, true]] as const) for (const name of names) {
    const art = await artOf(name, free);
    for (const style of STYLES) {
      const r = await soXuat(page, art, style, { free });
      const s = Math.max(r.dom.worst, r.built.worst), l = r.lottie?.worst ?? 0;
      svg = Math.max(svg, s);
      lot = Math.max(lot, l);
      if (s > MAX_SVG || l > MAX_LOTTIE_KY) {
        failed = true;
        console.log(`  LỆCH chuyển động mới${free ? " (tự do)" : ""}: ${name} ${style}, SVG ${(s * 100).toFixed(1)}%, Lottie ${(l * 100).toFixed(1)}%`);
      }
    }
  }
  await close();
  console.log(`3. Chuyển động mới: ${KY_ICONS.length} icon trong khung, ${TD_ICONS.length} icon tự do x 4 style, SVG động lệch tối đa ${(svg * 100).toFixed(2)}% (cho phép ${MAX_SVG * 100}%), Lottie ${(lot * 100).toFixed(1)}% (cho phép ${MAX_LOTTIE_KY * 100}%)`);
}

await browser.close();
server.close();
console.log(failed ? "motion:verify: CÓ LỖI" : "motion:verify: đạt");
process.exit(failed ? 1 : 0);
