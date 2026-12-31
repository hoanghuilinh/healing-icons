// Tìm icon mà chuyển động vượt ra ngoài khung 24 x 24 (bị cắt khi hiển thị). Chạy sau npm run icons.
//   npm run motion:clip                 mọi icon, 4 style; ghi reports/motion-clip.json và in tóm tắt
//   npm run motion:clip -- bell,umbrella   chỉ vài icon
//   npm run motion:clip -- --fit        sửa: icon bị cắt được thu biên độ (motion/fit.json) theo nấc 0,9 / 0,8 / 0,65 / 0,5 /
//                                       0,4 / 0,3, mỗi nấc chạy lại npm run icons và đo lại, tới khi vừa khung (vài chục phút).
//                                       Thu tới 0,3 vẫn bị cắt thì icon gần như đứng yên: chuyển sang kiểu nhấn vào trong
//                                       (motion/keyframes/inward.json, biến thể ở scripts/lib/inward.ts), trừ icon làm tay.
// Cách đo: vẽ Animated SVG với overflow visible, có lề 6 đơn vị quanh khung; tạm dừng mọi animation ở từng thời điểm
// (mỗi 25 ms tới hết lượt), chụp, đếm điểm mực nằm ngoài khung (cho phép lệch 0,5 đơn vị cho khử răng cưa).
// Mực tính theo độ đậm, nên phần đang mờ dần (độ mờ thấp) ít bị tính.
import { existsSync, readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { FRAME } from "../src/lib/icon-types.ts";
import { INWARD_VARIANTS, inwardVariant } from "./lib/inward.ts";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const sharp = require("sharp");
const ROOT = path.resolve(import.meta.dirname, "..");
const DIR = path.join(ROOT, "public/svg-animated");
const STYLES = ["outline", "outline-duo", "fill", "fill-duo"];
const U = 1.5; // px mỗi đơn vị viewBox (icon 36 px)
const M = 8; // lề (đơn vị)
const CELL = (FRAME + 2 * M) * U;
const COLS = 40;
// Không cho vượt khung (Linh, 15/12/2026): khung trùng mép điểm ảnh nên không cần dung sai; MIN_INK lọc răng cưa.
const TOL = 0; // px
const MIN_INK = 4; // tổng độ đậm (đơn vị: điểm đen đặc) tối thiểu để tính là bị cắt

const FIT = process.argv.includes("--fit");
const only = (process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "").split(",").filter(Boolean);
const all = readdirSync(path.join(DIR, "outline")).map((f) => f.replace(/\.svg$/, "")).sort();

type Hit = { n: string; s: string; out: number; t: number; side: string };

/** Đo các icon (mọi style có file), trả về chỗ vượt khung xa nhất của từng icon x style bị cắt. */
async function measure(names: string[], log = true): Promise<Hit[]> {
const items = names.flatMap((n) => STYLES.filter((s) => existsSync(path.join(DIR, s, `${n}.svg`))).map((s) => ({ n, s })));
const worst = new Map<string, Hit>();
const browser = await chromium.launch();
const BATCH = 800;
for (let b = 0; b < items.length; b += BATCH) {
  const part = items.slice(b, b + BATCH);
  const rows = Math.ceil(part.length / COLS);
  const page = await browser.newPage({ viewport: { width: COLS * CELL, height: rows * CELL }, deviceScaleFactor: 1 });
  const cells = part
    .map(({ n, s }, i) => {
      const svg = readFileSync(path.join(DIR, s, `${n}.svg`), "utf8").replace('width="24" height="24"', `width="${FRAME * U}" height="${FRAME * U}"`);
      // Ô ngoài cắt theo ô (overflow hidden): icon văng xa không lấn sang ô bên cạnh làm đo sai.
      return `<div style="position:absolute;left:${(i % COLS) * CELL}px;top:${Math.floor(i / COLS) * CELL}px;width:${CELL}px;height:${CELL}px;overflow:hidden"><div style="position:absolute;left:${M * U}px;top:${M * U}px;width:${FRAME * U}px;height:${FRAME * U}px">${svg}</div></div>`;
    })
    .join("");
  await page.setContent(`<style>body{margin:0;background:#fff;color:#000;--hi-c2:#000}svg{overflow:visible;display:block}</style>${cells}`);
  const dur: number = await page.evaluate(() => {
    let m = 0;
    for (const a of document.getAnimations()) {
      a.pause();
      const t = a.effect?.getComputedTiming();
      m = Math.max(m, Number(t?.delay ?? 0) + Number(t?.duration ?? 0));
    }
    return Math.min(m, 3000);
  });
  for (let t = 0; t <= dur; t += 25) {
    await page.evaluate((tt: number) => {
      for (const a of document.getAnimations()) a.currentTime = tt;
    }, t);
    const png = await page.screenshot({ type: "png" });
    const { data, info } = await sharp(png).greyscale().raw().toBuffer({ resolveWithObject: true });
    part.forEach(({ n, s }, i) => {
      const x0 = (i % COLS) * CELL, y0 = Math.floor(i / COLS) * CELL;
      const lo = M * U - TOL, hi = (M + FRAME) * U + TOL;
      let ink = 0, far = 0;
      const sides = { left: 0, right: 0, top: 0, bottom: 0 };
      for (let y = 0; y < CELL; y++) {
        for (let x = 0; x < CELL; x++) {
          if (x >= lo && x < hi && y >= lo && y < hi) continue;
          const v = (255 - data[(y0 + y) * info.width + x0 + x]) / 255;
          if (v < 0.15) continue;
          ink += v;
          const d = Math.max(lo - x, x - hi + 1, lo - y, y - hi + 1, 0) / U;
          far = Math.max(far, d);
          if (x < lo) sides.left += v;
          if (x >= hi) sides.right += v;
          if (y < lo) sides.top += v;
          if (y >= hi) sides.bottom += v;
        }
      }
      if (ink < MIN_INK) return;
      const key = `${n}/${s}`;
      const prev = worst.get(key);
      const out = Math.round((far + TOL / U) * 100) / 100; // đơn vị viewBox vượt ra ngoài khung
      if (!prev || out > prev.out) {
        const side = Object.entries(sides).sort((a, b) => b[1] - a[1])[0][0];
        worst.set(key, { n, s, out, t, side });
      }
    });
  }
  await page.close();
  if (log) process.stdout.write(`\r  ${Math.min(b + BATCH, items.length)}/${items.length}`);
}
await browser.close();
return [...worst.values()].sort((a, b) => b.out - a.out);
}

const FITS = path.join(ROOT, "motion/fit.json");
const STEPS = [0.9, 0.8, 0.65, 0.5, 0.4, 0.3];
const KF = path.join(ROOT, "motion/keyframes");
const INWARD = path.join(KF, "inward.json");
const categoryOf = new Map(readdirSync(path.join(ROOT, "icons/outline")).flatMap((c) => readdirSync(path.join(ROOT, "icons/outline", c)).map((f) => [f.replace(/\.svg$/, ""), c] as const)));
const handMade = new Set(["custom.json", "springs.json", "remade.json"].flatMap((f) => Object.keys(JSON.parse(readFileSync(path.join(KF, f), "utf8")))));
let hits: Hit[];
if (FIT) {
  const fit: Record<string, number> = existsSync(FITS) ? JSON.parse(readFileSync(FITS, "utf8")) : {};
  // Lần đo đầy đủ trước (reports/motion-clip.json) đã có thì bắt đầu từ đó, khỏi đo lại 3.503 icon.
  const REPORT = path.join(ROOT, "reports/motion-clip.json");
  const fresh = only.length || !existsSync(REPORT);
  // Đo lại thì build trước, để bản đo khớp motion/fit.json hiện tại.
  if (fresh) execSync("npm run icons", { cwd: ROOT, stdio: "ignore" });
  const start = fresh ? await measure(only.length ? only : all) : (JSON.parse(readFileSync(REPORT, "utf8")) as Hit[]);
  let pending = [...new Set(start.map((h) => h.n))];
  console.log(`\nmotion:clip --fit: ${pending.length} icon bị cắt`);
  const stuck = new Set<string>();
  const inward: Record<string, unknown> = JSON.parse(readFileSync(INWARD, "utf8"));
  const toInward: string[] = [];
  while (pending.length) {
    for (const n of pending) {
      const next = STEPS.find((k) => k < (fit[n] ?? 1));
      if (next !== undefined) fit[n] = next;
      else if (!inward[n] && !handMade.has(n)) {
        inward[n] = INWARD_VARIANTS[inwardVariant(n, categoryOf.get(n) ?? "")];
        delete fit[n];
        toInward.push(n);
      } else stuck.add(n);
    }
    writeFileSync(INWARD, JSON.stringify(inward) + "\n");
    pending = pending.filter((n) => !stuck.has(n));
    if (!pending.length) break;
    writeFileSync(FITS, JSON.stringify(Object.fromEntries(Object.entries(fit).sort()), null, 1) + "\n");
    execSync("npm run icons", { cwd: ROOT, stdio: "ignore" });
    pending = [...new Set((await measure(pending, false)).map((h) => h.n))];
    console.log(`  còn ${pending.length} icon bị cắt`);
  }
  // Icon vẫn bị cắt ở nấc nhỏ nhất (thường do hình vẽ sát mép, không phải chuyển động): bỏ hệ số, ghi lại để xem tay.
  for (const n of stuck) delete fit[n];
  writeFileSync(FITS, JSON.stringify(Object.fromEntries(Object.entries(fit).sort()), null, 1) + "\n");
  execSync("npm run icons", { cwd: ROOT, stdio: "ignore" });
  hits = await measure([...stuck], false);
  console.log(`motion:clip --fit: ${Object.keys(fit).length} icon có hệ số trong motion/fit.json; ${toInward.length} icon chuyển sang kiểu nhấn vào trong; ${stuck.size} icon không sửa được`);
} else {
  hits = await measure(only.length ? only : all);
}
mkdirSync(path.join(ROOT, "reports"), { recursive: true });
if (!only.length) writeFileSync(path.join(ROOT, "reports/motion-clip.json"), JSON.stringify(hits, null, 1));
const icons = new Set(hits.map((h) => h.n));
console.log(`\nmotion:clip: ${icons.size} icon (${hits.length} icon x style) vượt khung`);
for (const h of hits.slice(0, 30)) console.log(`  ${h.n} ${h.s}: ${h.out} đơn vị, ${h.side}, ${h.t} ms`);
if (hits.length) process.exitCode = 1;
