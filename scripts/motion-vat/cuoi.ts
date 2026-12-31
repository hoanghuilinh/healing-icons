// Khung cuối phải trùng hình tĩnh ở cả 4 style (so điểm ảnh, kể cả màu lớp phụ). Chỉ vẽ icon có bộ phận dừng ở góc khác 0.
//   node --experimental-strip-types scripts/motion-vat/cuoi.ts [tên,tên]     (dùng VAT_TMP nếu có)
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import path from "node:path";
import { loadIcon, STYLES } from "./load.ts";
import { framesOf } from "./geo.ts";
import { serialize } from "../../src/lib/svg-node.ts";
const sharp = createRequire(import.meta.url)("sharp");
const ROOT = path.resolve(import.meta.dirname, "../.."), T = process.env.VAT_TMP;
const J = (a: string, b: string) => JSON.parse(readFileSync(T ? path.join(T, a) : path.join(ROOT, b), "utf8"));
const kf = J("vat.json", "motion/keyframes/vat.json"), maps = J("vat-map.json", "motion/vat-map.json");
const names = process.argv[2] ? process.argv[2].split(",") : Object.keys(kf);
let bad = 0, drawn = 0;
for (const n of names) {
  const ic = loadIcon(n);
  if (!ic) continue;
  for (const s of STYLES) {
    const els = ic[s];
    if (!els) continue;
    els.forEach((e, i) => (e.part = maps[n][s][i]));
    const last = els.map((e) => framesOf(e, kf[n])?.frames.at(-1));
    const off = last.some((x) => x && (x.m.some((v, i) => Math.abs(v - [1, 0, 0, 1, 0, 0][i]) > 0.004) || Math.abs(x.d ?? 0) > 0.004));
    if (!off) continue;
    drawn++;
    const draw = (end: boolean) => sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="90" height="90" viewBox="0 0 24 24"><rect width="24" height="24" fill="#fff"/>${els.map((e, i) => `<g ${end && last[i] ? `transform="matrix(${last[i]!.m.join(" ")})"` : ""}>${serialize([e.node]).replaceAll("var(--hi-c2,currentColor)", "#1d4ed8").replaceAll("currentColor", "#000")}</g>`).join("")}</svg>`)).greyscale().raw().toBuffer();
    const [a, b] = await Promise.all([draw(false), draw(true)]);
    let d = 0;
    for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 70) d++;
    if (d > 20) { bad++; console.log(`${n} ${s}: lệch ${d} điểm ảnh`); }
  }
}
console.log(`motion:vat cuối lượt: ${bad} lỗi (vẽ so ${drawn} bản dừng ở góc khác 0)`);
if (bad) process.exitCode = 1;
