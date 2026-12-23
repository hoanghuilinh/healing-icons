// Dựng SVG thành PNG nền trong suốt bằng Chrome: node svg-anh.mjs viec.json 320   (viec.json: [[file.svg, ra.png], ...])
import fs from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const viec = JSON.parse(fs.readFileSync(process.argv[2], "utf8")), N = +process.argv[3];
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: N * 4, height: N * 3 } });
  const trang = process.argv[2].replace(/\.json$/, ".html");
  for (let i = 0; i < viec.length; i += 12) {
    const lo = viec.slice(i, i + 12);
    fs.writeFileSync(trang, `<style>body{margin:0;font-size:0;background:transparent}img{width:${N}px;height:${N}px;object-fit:contain}</style>` + lo.map(([f]) => `<img src="${pathToFileURL(f).href.replace(/"/g, "%22")}">`).join(""));
    await p.goto(pathToFileURL(trang).href);
    await p.evaluate(() => Promise.all([...document.images].map((x) => x.decode().catch(() => {}))));
    for (let k = 0; k < lo.length; k++) await p.screenshot({ path: lo[k][1], omitBackground: true, clip: { x: (k % 4) * N, y: Math.floor(k / 4) * N, width: N, height: N } });
  }
  await b.close();
})().catch((e) => { console.error(e.message); process.exit(1); });
