// Trang duyệt kiểu nhấn vào trong: lưới Animated SVG chạy lặp, chọn style, lọc biến thể, tìm tên. Chạy sau npm run icons.
//   npm run motion:inward-page                 mọi icon trong motion/keyframes/inward.json
//   npm run motion:inward-page -- a,b,c        chỉ vài icon (tên nằm ngoài inward.json ghi là "Chuyển động riêng")
// Ghi reports/inward-review.html (không commit); xem bằng trình duyệt hoặc đăng làm trang riêng tư để Linh bình luận.
import { existsSync, readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { INWARD_LABEL, variantOf } from "./lib/inward.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const STYLES = ["outline", "outline-duo", "fill", "fill-duo"];
const inward: Record<string, unknown> = JSON.parse(readFileSync(path.join(ROOT, "motion/keyframes/inward.json"), "utf8"));
const only = (process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "").split(",").filter(Boolean);
const names = (only.length ? only : Object.keys(inward).sort()).filter((n) => existsSync(path.join(ROOT, "public/svg-animated/outline", `${n}.svg`)));
const category = new Map(readdirSync(path.join(ROOT, "icons/outline")).flatMap((c) => readdirSync(path.join(ROOT, "icons/outline", c)).map((f) => [f.replace(/\.svg$/, ""), c] as const)));

const labels: Record<string, string> = { own: "Chuyển động riêng", ...INWARD_LABEL, old: "Nhấn (bản đầu)" };
const variant = Object.fromEntries(names.map((n) => [n, n in inward ? (variantOf(inward[n]) ?? "old") : "own"]));
const svg = Object.fromEntries(STYLES.map((s) => [s, Object.fromEntries(names.flatMap((n) => {
  const f = path.join(ROOT, "public/svg-animated", s, `${n}.svg`);
  return existsSync(f) ? [[n, readFileSync(f, "utf8")]] : [];
}))]));
const data = JSON.stringify({ names, var: variant, cat: Object.fromEntries(names.map((n) => [n, category.get(n) ?? ""])), labels, svg }).replaceAll("</", "<\\/");
const intro = `${names.length} icon vẽ sát mép, nhấn vào trong nên không bao giờ vượt khung 24 x 24. Icon nào chưa đẹp, ghi tên icon kèm nhận xét.`;
const html = readFileSync(path.join(ROOT, "scripts/motion-inward-page/template.html"), "utf8").replace("__INTRO__", intro).replace("__DATA__", () => data);
mkdirSync(path.join(ROOT, "reports"), { recursive: true });
writeFileSync(path.join(ROOT, "reports/inward-review.html"), html);
console.log(`motion:inward-page: ${names.length} icon -> reports/inward-review.html (${Math.round(html.length / 1024)} KB)`);
