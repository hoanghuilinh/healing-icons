// Kiểm tra nhãn bộ phận (data-part) của các icon có file motion/<tên>.json:
// cùng một bộ phận phải nằm cùng chỗ ở mọi style. Vẽ riêng từng bộ phận (sharp), lấy trọng tâm,
// so với style đầu tiên có bộ phận đó; lệch quá ngưỡng là nhãn gán sai (ví dụ map-pin Outline 09/12/2026).
// Chạy sau `npm run icons` (cần public/svg/). Lệnh: npm run motion:check
import { createRequire } from "node:module";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const ROOT = path.join(import.meta.dirname, "..");
const sharp = createRequire(import.meta.url)("sharp");
const STYLES = ["outline", "outline-duo", "fill", "fill-duo"];
const LIMIT = 3.34; // đơn vị viewBox (khung 24)
const PX = 72;
// Lệch do hình vẽ khác nhau giữa các style, không phải gán sai nhãn (đã xem tận mắt).
const KNOWN: Record<string, string> = {
  "download/fill/arrow": "Fill chỉ còn thân mũi tên phía trên, đầu mũi tên khoét vào khay",
  "envelope/fill/flap": "Fill tách phong bì thành nắp trên và thân dưới",
  "envelope/fill/body": "Fill tách phong bì thành nắp trên và thân dưới",
  "aperture/fill-duo/l0s0": "Fill Duo vẽ 3 lá chắn lớn thay cho vòng ngoài và 6 lá (chép Iconly, 10/12/2026)",
  "aperture/fill-duo/l0s5": "Fill Duo vẽ 3 lá chắn lớn thay cho vòng ngoài và 6 lá (chép Iconly, 10/12/2026)",
};

async function centroid(svg: string, part: string): Promise<[number, number] | null> {
  const one = svg
    .replace(/ width="\d+" height="\d+"/, ` width="${PX}" height="${PX}"`)
    .replace(/<svg([^>]*)>/, `<svg$1><style>[data-part]:not([data-part="${part}"]){display:none}</style>`)
    .replaceAll("currentColor", "#000")
    .replaceAll("var(--hi-c2,currentColor)", "#000");
  const { data, info } = await sharp(Buffer.from(one)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let sx = 0, sy = 0, n = 0;
  for (let i = 0; i < info.width * info.height; i++) {
    const a = data[i * 4 + 3];
    if (!a) continue;
    sx += (i % info.width) * a;
    sy += Math.floor(i / info.width) * a;
    n += a;
  }
  const k = 24 / PX;
  return n ? [(sx / n) * k, (sy / n) * k] : null;
}

const problems: string[] = [];
let checked = 0;
for (const file of readdirSync(path.join(ROOT, "motion")).filter((f) => f.endsWith(".json"))) {
  const { icon, partMap } = JSON.parse(readFileSync(path.join(ROOT, "motion", file), "utf8"));
  const ref: Record<string, { style: string; c: [number, number] }> = {};
  for (const style of STYLES) {
    const p = path.join(ROOT, "public/svg", style, `${icon}.svg`);
    if (!existsSync(p) || !partMap?.[style]) continue;
    const svg = readFileSync(p, "utf8");
    for (const part of new Set<string>(partMap[style])) {
      if (part === "tint") continue;
      const c = await centroid(svg, part);
      checked++;
      if (!c) {
        problems.push(`${icon} ${style}: bộ phận "${part}" không vẽ ra gì`);
        continue;
      }
      if (!ref[part]) {
        ref[part] = { style, c };
        continue;
      }
      const d = Math.hypot(c[0] - ref[part].c[0], c[1] - ref[part].c[1]);
      if (d > LIMIT && !KNOWN[`${icon}/${style}/${part}`]) {
        problems.push(
          `${icon} ${style}: "${part}" lệch ${d.toFixed(1)} so với ${ref[part].style} ` +
            `(${c.map((v) => v.toFixed(1)).join(",")} / ` + ref[part].c.map((v) => v.toFixed(1)).join(",") + ")"
        );
      }
    }
  }
}

console.log(`motion:check: ${checked} bộ phận, ${problems.length} nghi gán sai nhãn`);
for (const p of problems) console.log("  - " + p);

// Cú nhảy lọt giữa khung hình: Lottie lấy mẫu 60 fps (16,7 ms một khung). Đoạn tuyến tính "0,0,1,1" dài từ 1 tới
// dưới 3 khung (cú nhảy) phải bắt đầu và kết thúc đúng khung hình, nếu không Lottie lệch Animated SVG
// (text-align-justify, 16/12/2026). Đoạn ngắn hơn 1 khung là cắt cảnh tức thì, không tính.
const FRAME = 1000 / 60;
const onFrame = (t: number) => Math.abs(t / FRAME - Math.round(t / FRAME)) < 1e-6;
const subframe: string[] = [];
const KF = path.join(ROOT, "motion", "keyframes");
for (const file of readdirSync(KF).filter((f) => f.endsWith(".json"))) {
  const all = JSON.parse(readFileSync(path.join(KF, file), "utf8")) as Record<string, unknown>;
  for (const [name, spec] of Object.entries(all)) {
    const walk = (v: unknown, at: string) => {
      if (!v || typeof v !== "object") return;
      if (Array.isArray(v) && v.length > 1 && v.every((k) => Array.isArray(k) && typeof k[0] === "number")) {
        for (let i = 0; i + 1 < v.length; i++) {
          const [a, b] = [v[i][0] as number, v[i + 1][0] as number];
          if (v[i][2] === "0,0,1,1" && b - a >= FRAME && b - a < 50 && !(onFrame(a) && onFrame(b))) subframe.push(`${file} ${name} ${at}: ${a} → ${b} ms`);
        }
        return;
      }
      for (const [k, c] of Object.entries(v)) walk(c, at ? `${at}.${k}` : k);
    };
    walk(spec, "");
  }
}
console.log(`motion:check: ${subframe.length} cú nhảy keyframe lệch khung hình 60 fps`);
for (const p of subframe.slice(0, 30)) console.log("  - " + p);
if (problems.length || subframe.length) process.exitCode = 1;
