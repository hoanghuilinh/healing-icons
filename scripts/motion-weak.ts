// Tìm icon chuyển động quá yếu (gần như đứng yên). Chạy sau npm run icons.
//   npm run motion:weak                  mọi icon tự sinh / preset / kiểu nhấn (bỏ icon làm tay), cả 4 style (khoảng 32 phút)
//   npm run motion:weak -- bell,umbrella  chỉ vài icon; --styles outline,fill để đo vài style
//   npm run motion:weak -- <tên> --handmade  đo cả icon làm tay (custom, springs, remade), chỉ để xem
//   npm run motion:weak -- --fix         icon yếu chuyển sang kiểu nhấn vào trong (motion/keyframes/inward.json), bỏ hệ số ở fit.json
// Cách đo: vẽ Animated SVG từng style, so từng thời điểm (mỗi 25 ms; mọi animation dừng sẵn từ đầu để icon chạy xong trước khi đo không bị tính là đứng yên) với khung nghỉ; độ mạnh = tổng lệch điểm ảnh lớn nhất
// chia cho lượng viền của icon (khoảng số điểm ảnh dịch chuyển), lấy style yếu nhất; hình đặc và hình nét cùng thang.
// Kiểu nhấn vào trong đo được khoảng 1,8 đến 3; dưới MIN thì coi là yếu (17/12/2026).
// Thoát mã 1 nếu có icon yếu (CI Motion verify chạy trên icon PR đổi).
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { INWARD_VARIANTS, inwardVariant, variantOf } from "./lib/inward.ts";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const sharp = require("sharp");
const ROOT = path.resolve(import.meta.dirname, "..");
const KF = path.join(ROOT, "motion/keyframes");
const MIN = 1;
const CELL = 72, // px mỗi icon
   COLS = 30, BATCH = 600;

const FIX = process.argv.includes("--fix");
const si = process.argv.indexOf("--styles");
const STYLES = si > 0 ? process.argv[si + 1].split(",") : ["outline", "outline-duo", "fill", "fill-duo"];
const only = (process.argv.slice(2).find((a, i, arr) => !a.startsWith("--") && arr[i - 1] !== "--styles") ?? "").split(",").filter(Boolean);
const handMade = new Set(["custom.json", "springs.json", "remade.json"].flatMap((f) => Object.keys(JSON.parse(readFileSync(path.join(KF, f), "utf8")))));
const all = readdirSync(path.join(ROOT, "public/svg-animated/outline")).map((f) => f.replace(/\.svg$/, "")).sort();
const names = (only.length ? only.filter((n) => all.includes(n)) : all).filter((n) => process.argv.includes("--handmade") || !handMade.has(n));

async function measure(list: string[], style: string): Promise<Map<string, number>> {
  const DIR = path.join(ROOT, "public/svg-animated", style);
  const out = new Map<string, number>();
  const browser = await chromium.launch();
  for (let b = 0; b < list.length; b += BATCH) {
    const part = list.slice(b, b + BATCH);
    const rows = Math.ceil(part.length / COLS);
    const page = await browser.newPage({ viewport: { width: COLS * CELL, height: rows * CELL }, deviceScaleFactor: 1 });
    const cells = part.map((n, i) => `<div style="position:absolute;left:${(i % COLS) * CELL}px;top:${Math.floor(i / COLS) * CELL}px;width:${CELL}px;height:${CELL}px;overflow:hidden">${readFileSync(path.join(DIR, `${n}.svg`), "utf8").replace('width="24" height="24"', `width="${CELL}" height="${CELL}"`)}</div>`).join("");
    await page.setContent(`<style>body{margin:0;background:#fff;color:#000;--hi-c2:#000}svg{display:block}*{animation-play-state:paused!important}</style>${cells}`);
    const dur: number = await page.evaluate(() => {
      let m = 0;
      for (const a of document.getAnimations()) { a.pause(); const t = a.effect?.getComputedTiming(); m = Math.max(m, Number(t?.delay ?? 0) + Number(t?.duration ?? 0)); }
      return Math.min(m, 3000);
    });
    const shot = async (t: number) => {
      await page.evaluate((tt: number) => new Promise<void>((res) => { for (const a of document.getAnimations()) a.currentTime = tt; requestAnimationFrame(() => requestAnimationFrame(() => res())); }), t);
      const { data, info } = await sharp(await page.screenshot({ type: "png" })).greyscale().raw().toBuffer({ resolveWithObject: true });
      return { data: data as Buffer, w: info.width as number };
    };
    const rest = await shot(0);
    const ink = part.map(() => 0), best = part.map(() => 0);
    const each = (fn: (i: number, k: number) => void) => part.forEach((_, i) => {
      const x0 = (i % COLS) * CELL, y0 = Math.floor(i / COLS) * CELL;
      for (let y = 0; y < CELL; y++) for (let x = 0; x < CELL; x++) fn(i, (y0 + y) * rest.w + x0 + x);
    });
    // Lượng "viền" của icon (điểm ảnh sát biên hình), để hình đặc (Fill) và hình nét (Outline) so được với nhau.
    each((i, k) => { const p = rest.data[k]; if (k % rest.w === rest.w - 1 || k + rest.w >= rest.data.length) return; ink[i] += (Math.abs(p - rest.data[k + 1]) + Math.abs(p - rest.data[k + rest.w])) / 255; });
    for (let t = 25; t <= dur; t += 25) {
      const s = await shot(t);
      const d = part.map(() => 0);
      each((i, k) => { d[i] += Math.abs(s.data[k] - rest.data[k]) / 255; });
      d.forEach((v, i) => { best[i] = Math.max(best[i], v / Math.max(ink[i], 1)); });
    }
    part.forEach((n, i) => out.set(n, Math.round(best[i] * 1000) / 1000));
    await page.close();
    process.stdout.write(`\r  ${Math.min(b + BATCH, list.length)}/${list.length}`);
  }
  await browser.close();
  return out;
}

// Độ mạnh của icon = style yếu nhất trong các style đo.
const amount = new Map<string, number>(), weakest = new Map<string, string>(), weakStyles = new Map<string, string[]>();
for (const st of STYLES) {
  for (const [n, v] of await measure(names, st)) {
    if (!amount.has(n) || v < amount.get(n)!) { amount.set(n, v); weakest.set(n, st); }
    if (v < MIN) weakStyles.set(n, [...(weakStyles.get(n) ?? []), st]);
  }
}
writeFileSync(path.join(ROOT, "reports/motion-amount.json"), JSON.stringify(Object.fromEntries([...amount].sort()), null, 1) + "\n");
const weak = [...amount].filter(([, v]) => v < MIN).sort((a, b) => a[1] - b[1]);
const inwardNow = JSON.parse(readFileSync(path.join(KF, "inward.json"), "utf8"));
console.log(`\nmotion:weak: ${weak.length} icon chuyển động yếu (dưới ${MIN})`);
for (const [n, v] of weak) console.log(`  ${n}: ${v} (${weakest.get(n)})${n in inwardNow ? " (đã là kiểu nhấn)" : ""}`);
writeFileSync(path.join(ROOT, "reports/motion-weak.json"), JSON.stringify(Object.fromEntries(weak), null, 1) + "\n");

if (FIX && weak.length) {
  const category = new Map(readdirSync(path.join(ROOT, "icons/outline")).flatMap((c) => readdirSync(path.join(ROOT, "icons/outline", c)).map((f) => [f.replace(/\.svg$/, ""), c] as const)));
  const INWARD = path.join(KF, "inward.json"), FITS = path.join(ROOT, "motion/fit.json");
  const inward = JSON.parse(readFileSync(INWARD, "utf8"));
  const fit: Record<string, number> = JSON.parse(readFileSync(FITS, "utf8"));
  for (const [n] of weak) {
    // Đã là kiểu nhấn mà vẫn yếu (nét mảnh: một đường, dấu cộng): đổi sang nhấn nghiêng, góc xoay thấy rõ hơn.
    const ws = weakStyles.get(n)!;
    if (n in inward) {
      const cur = inward[n], v = variantOf(cur);
      // Kiểu nhấn chỉ ở vài style mà style khác cũng yếu: mở rộng danh sách style.
      if (cur.styles && ws.some((st) => !cur.styles.includes(st))) { const all = [...new Set([...cur.styles, ...ws])]; inward[n] = all.length === 4 ? { ...cur, styles: undefined } : { ...cur, styles: all }; if (all.length === 4) delete fit[n]; }
      else if (v === "press" || v === "squash") inward[n] = { ...INWARD_VARIANTS.tilt, ...(cur.styles ? { styles: cur.styles } : {}) };
      continue;
    }
    const spec = INWARD_VARIANTS[inwardVariant(n, category.get(n) ?? "")];
    // Yếu ở cả 4 style: kiểu nhấn cho mọi style. Chỉ vài style: kiểu nhấn ở các style đó, style khác giữ chuyển động cũ và hệ số fit.
    if (ws.length === 4) { inward[n] = spec; delete fit[n]; } else inward[n] = { ...spec, styles: ws };
  }
  writeFileSync(INWARD, JSON.stringify(inward) + "\n");
  writeFileSync(FITS, JSON.stringify(Object.fromEntries(Object.entries(fit).sort()), null, 1) + "\n");
  console.log(`motion:weak --fix: ${weak.length} icon chuyển sang kiểu nhấn vào trong (icon đã là kiểu nhấn thì sang nhấn nghiêng); chạy lại npm run icons rồi motion:clip`);
} else if (weak.length) process.exitCode = 1;
