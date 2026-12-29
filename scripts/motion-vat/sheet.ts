// Dải khung hình để xem bằng mắt: mỗi icon một hàng, 9 khung Outline rồi 4 khung Outline Duo, 4 Fill, 4 Fill Duo.
//   node --experimental-strip-types scripts/motion-vat/sheet.ts <file txt trong motion/vat | tên,tên> <file.png> [trang] [số icon mỗi trang]
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { parseVat } from "./dsl.ts";
import { loadIcon, STYLES } from "./load.ts";
import { framesOf } from "./geo.ts";
import { serialize, setAttr } from "../../src/lib/svg-node.ts";
import type { KeyframeSpec } from "../../src/lib/motion-core.ts";
const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = path.resolve(import.meta.dirname, "../..");
const [what, file, page = "1", per = "12"] = process.argv.slice(2);
const f = path.join(ROOT, "motion/vat", `${what}.txt`);
let names = existsSync(f) ? parseVat(readFileSync(f, "utf8"), what).map((r) => r.name) : what.split(",");
const total = Math.ceil(names.length / +per);
names = names.slice((+page - 1) * +per, +page * +per);
const TMP = process.env.VAT_TMP;
const kf: Record<string, KeyframeSpec> = JSON.parse(readFileSync(TMP ? path.join(TMP, "vat.json") : path.join(ROOT, "motion/keyframes/vat.json"), "utf8"));
const maps: Record<string, Record<string, (string | null)[]>> = JSON.parse(readFileSync(TMP ? path.join(TMP, "vat-map.json") : path.join(ROOT, "motion/vat-map.json"), "utf8"));
const S = 54, AT = { outline: [0, 0.12, 0.22, 0.32, 0.42, 0.52, 0.64, 0.78, 1], other: [0.22, 0.36, 0.52, 0.7] };
const rows = names.map((n) => {
  const ic = loadIcon(n)!, spec = kf[n];
  const cells = STYLES.flatMap((s) => {
    const els = ic[s];
    if (!els) return AT.other.map(() => "<td></td>");
    els.forEach((e, i) => (e.part = maps[n][s][i]));
    const fr = els.map((e) => framesOf(e, spec));
    return (s === "outline" ? AT.outline : AT.other).map((u) => {
      const body = els.map((e, i) => {
        const node = { ...e.node, attrs: e.node.attrs.map((a) => [...a] as [string, string]) };
        const F = fr[i];
        if (F) {
          const x = F.frames.reduce((a, b) => (Math.abs(b.t - u * spec.dur) < Math.abs(a.t - u * spec.dur) ? b : a));
          if (x.op !== null) setAttr(node, "opacity", String(Math.max(0, x.op)));
          if (x.d !== null && Math.abs(x.d) > 1e-4 && e.stroked) { setAttr(node, "pathLength", "1"); setAttr(node, "stroke-dasharray", "1 2"); setAttr(node, "stroke-dashoffset", String(x.d)); }
          return `<g transform="matrix(${x.m.map((v) => v.toFixed(4)).join(" ")})">${serialize([node])}</g>`;
        }
        return serialize([node]);
      }).join("");
      return `<td class="${s}"><svg width="${S}" height="${S}" viewBox="0 0 18 18">${body}</svg></td>`;
    });
  });
  return `<tr><th>${n}</th>${cells.join("")}</tr>`;
});
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1290, height: 100 }, deviceScaleFactor: 1 });
await p.setContent(`<style>body{margin:0;font:9px sans-serif;background:#fff;color:#111;--hi-c2:#2563eb}table{border-collapse:collapse}td{padding:1px;border:1px solid #ddd}th{width:70px;max-width:70px;word-break:break-all;text-align:left}svg{display:block;overflow:visible;background:#f7f7f7}td.outline{border-color:#bbb}</style><table>${rows.join("")}</table>`);
await p.screenshot({ path: file, fullPage: true });
await b.close();
console.log(`trang ${page}/${total}: ${names.join(", ")}`);
