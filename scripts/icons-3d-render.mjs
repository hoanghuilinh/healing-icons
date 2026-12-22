// Chụp ảnh icon 3D cho repo: data/icons-3d.json -> icons-3d/<style>/<tên>.webp (1024 x 1024, nền trong suốt).
// Icon có "front": true chụp thêm ảnh nhìn thẳng: icons-3d/<style>/front/<tên>.webp.
//   npm run icons:3d                 chỉ chụp ảnh còn thiếu
//   npm run icons:3d -- heart gear   chụp lại vài icon
//   npm run icons:3d -- --all        chụp lại tất cả (1 đến 2 phút)
// Chạy ở máy phát triển (cần Playwright + Chromium), KHÔNG chạy lúc build trên Vercel: ảnh đã commit sẵn.
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const { chromium } = createRequire(import.meta.url)("playwright");
const { styles, icons } = JSON.parse(readFileSync(path.join(ROOT, "data/icons-3d.json"), "utf8"));
const args = process.argv.slice(2);
const names = args.filter((a) => !a.startsWith("--"));
const unknown = names.filter((n) => !icons[n]);
if (unknown.length) throw new Error(`Không có trong data/icons-3d.json: ${unknown.join(", ")}`);
const file = (s, n, front) => path.join(ROOT, "icons-3d", s, front ? "front" : "", `${n}.webp`);
const jobs = Object.keys(styles).flatMap((s) =>
  (names.length ? names : Object.keys(icons))
    .flatMap((n) => (icons[n].front ? [[s, n, false], [s, n, true]] : [[s, n, false]]))
    .filter((job) => names.length || args.includes("--all") || !existsSync(file(...job))),
);
for (const s of Object.keys(styles)) mkdirSync(path.join(ROOT, "icons-3d", s, "front"), { recursive: true });

const map = { three: "/node_modules/three/build/three.module.js", "three-mesh-bvh": "/node_modules/three-mesh-bvh/build/index.module.js" };
const page = `<script type="importmap">${JSON.stringify({ imports: map })}</script><canvas id="c"></canvas><script type="module">
import { createEngine } from "/src/lib/icon-3d/engine.js";
const e = createEngine(document.getElementById("c"), { fine: 0.5 });
window.shot = async (id, style, front) => { e.load(id, style, front); const b = await e.shoot(1024); return new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result.split(",")[1]); r.readAsDataURL(b); }); };
</script>`;
const server = createServer((req, res) => {
  const f = path.join(ROOT, path.normalize(req.url));
  if (req.url === "/") return res.setHeader("content-type", "text/html").end(page);
  if (!/^\/(node_modules\/three|src\/lib\/icon-3d)/.test(req.url) || !existsSync(f)) return res.writeHead(404).end();
  res.setHeader("content-type", "text/javascript").end(readFileSync(f));
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));

const errors = [];
await Promise.all(
  [0, 1, 2, 3].map(async (k) => {
    const mine = jobs.filter((_, i) => i % 4 === k);
    if (!mine.length) return;
    const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
    const tab = await browser.newPage();
    tab.on("pageerror", (e) => {
      console.error(`Lỗi trong trang: ${e.message}`);
      process.exit(1);
    });
    await tab.goto(`http://127.0.0.1:${server.address().port}/`);
    await tab.waitForFunction(() => window.shot, null, { timeout: 60000 });
    for (const [style, name, front] of mine) {
      const png = Buffer.from(await tab.evaluate(([i, s, f]) => window.shot(i, s, f), [icons[name].id, style === "armor" ? "arm" : style, front]), "base64");
      // Luật của bộ icon: không gì được chạm mép khung.
      const { data, info } = await sharp(png).extractChannel("alpha").raw().toBuffer({ resolveWithObject: true });
      let edge = 0;
      let ink = 0;
      for (let i = 0; i < info.width; i++) edge = Math.max(edge, data[i], data[data.length - 1 - i], data[i * info.width], data[i * info.width + info.width - 1]);
      for (const a of data) if (a > 128) ink++;
      if (edge > 2) errors.push(`${style}/${name}: chạm mép khung (alpha ${edge})`);
      if (ink < data.length * 0.05) errors.push(`${style}/${name}: gần như trống (${((ink / data.length) * 100).toFixed(1)}%)`);
      writeFileSync(file(style, name, front), await sharp(png).webp({ quality: 86, effort: 4 }).toBuffer());
    }
    await browser.close();
  }),
);
server.close();
console.log(`icons:3d: chụp ${jobs.length} ảnh`);
if (errors.length) {
  console.error(errors.map((e) => `- ${e}`).join("\n"));
  process.exit(1);
}
