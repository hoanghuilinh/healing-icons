// Bản đồ mảng để viết động tác: vẽ outline phóng to, mỗi mảng một màu theo thứ tự.
//   node --experimental-strip-types scripts/motion-vat/atlas.ts <danh mục|tên,tên> <file.png> [trang] [số icon mỗi trang]
import { createRequire } from "node:module";
import { categoryOf, loadIcon, STYLES } from "./load.ts";
import { serialize } from "../../src/lib/svg-node.ts";
const sharp = createRequire(import.meta.url)("sharp");
const [what, file, page = "1", per = "40"] = process.argv.slice(2);
export const COLORS = ["#e11d1d", "#1d4ed8", "#15963f", "#f08c00", "#9333ea", "#0891b2", "#ec4899", "#78350f", "#64748b", "#a3b300"];
let names = [...categoryOf].filter(([, c]) => c === what).map(([n]) => n).sort();
if (!names.length) names = what.split(",");
const total = Math.ceil(names.length / +per);
if (+page > total) { console.error(`chỉ có ${total} trang`); process.exit(1); }
names = names.slice((+page - 1) * +per, +page * +per);
const COLS = 8, W = 150, H = 178;
const cells = names.map((n, i) => {
  const ic = loadIcon(n)!, ol = ic.outline!;
  const x = (i % COLS) * W, y = Math.floor(i / COLS) * H;
  const body = ol.map((e, k) => `<g color="${COLORS[k % 10]}" style="--hi-c2:${COLORS[k % 10]}">${serialize([e.node]).replaceAll("var(--hi-c2,currentColor)", COLORS[k % 10]).replaceAll("currentColor", COLORS[k % 10])}</g>`).join("");
  const dots = ol.map((_, k) => `<text x="${4 + (k % 16) * 9}" y="${H - 6 - (ol.length > 16 && k < 16 ? 9 : 0)}" font-size="10" font-weight="700" fill="${COLORS[k % 10]}">${k % 10}</text>`).join("");
  return `<g transform="translate(${x},${y})"><rect width="${W}" height="${H}" fill="#fff" stroke="#ddd"/><text x="4" y="11" font-size="${n.length > 24 ? 8 : 10}" fill="#111">${n}</text><svg x="13" y="15" width="124" height="124" viewBox="0 0 24 24"><rect width="24" height="24" fill="#f6f6f6"/>${body}</svg>${dots}</g>`;
});
const h = Math.ceil(names.length / COLS) * H;
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${COLS * W}" height="${h}" font-family="DejaVu Sans, sans-serif">${cells.join("")}</svg>`)).png().toFile(file);
console.log(`trang ${page}/${total}; số mảng outline / outline-duo / fill / fill-duo:`);
console.log(names.map((n) => { const ic = loadIcon(n)!; return `${n} ${STYLES.map((s) => ic[s]?.length ?? "-").join("/")}`; }).join("; "));
