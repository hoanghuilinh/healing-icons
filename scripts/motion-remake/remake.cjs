#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */
// Làm lại chuyển động tham khảo (số đo từng khung, chỉ để ở references/, không commit) thành keyframe lò xo của Healing:
// giữ nhịp chính (điểm đổi hướng, cú nhảy), bỏ chi tiết từng khung, làm tròn số, đoạn về nghỉ dùng lò xo motion/springs.json.
// Kết quả motion/keyframes/remade.json là dữ liệu của Healing; số đo gốc không vào repo hay gói (Linh duyệt 16/12/2026).
//   node scripts/motion-remake/remake.cjs [tên,tên]
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "../..");
const SRC = path.join(ROOT, "references/iconly-parts.json");
const OUT = path.join(ROOT, "motion/keyframes/remade.json");

// Mỗi kênh: giá trị nghỉ, thang để so độ lệch, bước làm tròn.
const CH = {
  r: { rest: 0, scale: 20, step: 0.5 },
  tx: { rest: 0, scale: 2, step: 0.05 },
  ty: { rest: 0, scale: 2, step: 0.05 },
  sx: { rest: 1, scale: 0.4, step: 0.01 },
  sy: { rest: 1, scale: 0.4, step: 0.01 },
  d: { rest: 0, scale: 0.4, step: 0.01 }, // dashoffset: 0 là nét vẽ đủ (1 là ẩn hết)
};
const EASE = "0.33,0,0.67,1";
const MAX_KF = 7;
const roundTo = (v, s) => Math.round(v / s) * s;
const fix = (v) => +v.toFixed(4);

/** Ramer–Douglas–Peucker trên (t / dur, v / scale). */
function rdp(pts, eps, dur, scale) {
  const keep = new Array(pts.length).fill(false);
  keep[0] = keep[pts.length - 1] = true;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    let best = -1, far = 0;
    for (let i = a + 1; i < b; i++) {
      const tA = pts[a][0] / dur, tB = pts[b][0] / dur, t = pts[i][0] / dur;
      const vA = pts[a][1] / scale, vB = pts[b][1] / scale, v = pts[i][1] / scale;
      const k = tB === tA ? 0 : (t - tA) / (tB - tA);
      const dist = Math.abs(v - (vA + (vB - vA) * k));
      if (dist > far) { far = dist; best = i; }
    }
    if (far > eps) { keep[best] = true; stack.push([a, best], [best, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}

function remakeChannel(series, c, dur) {
  const { rest, scale, step } = CH[c];
  const pts = series.map(([t, v]) => [t, v]);
  if (Math.max(...pts.map(([, v]) => Math.abs(v - rest))) < scale * 0.08) return null; // gần như đứng yên
  let eps = 0.05, out;
  do { out = rdp(pts, eps, dur, scale); eps *= 1.5; } while (out.length > MAX_KF);
  // Thời điểm theo nấc 50 ms (đúng 3 khung hình 60 fps: Lottie lấy mẫu theo khung, cú nhảy 25 ms lọt giữa hai khung
  // sẽ lệch so với Animated SVG), không trùng nhau; giá trị làm tròn; khung cuối về đúng tư thế nghỉ.
  const end = Math.round(dur / 50) * 50;
  const res = [];
  for (const [t, v] of out.slice(0, -1)) {
    let tt = Math.round(t / 50) * 50;
    if (res.length && tt <= res[res.length - 1][0]) tt = res[res.length - 1][0] + 50;
    if (tt >= end) break;
    res.push([tt, fix(roundTo(v, step))]);
  }
  res.push([end, rest]);
  // Khung đầu luôn là tư thế nghỉ (đúng hình tĩnh), không thì icon giật ngay khi bắt đầu chạy.
  // Góc xoay đầu là bội của 180 độ (do ghép bộ phận ngược chiều): dời cả kênh để khung đầu về 0, giữ nguyên nhịp xoay;
  // ép riêng khung đầu về 0 thì nét quay nửa vòng ngay lúc bắt đầu, lố khung.
  if (c === "r" && res[0][0] === 0 && res[0][1] !== 0 && Math.abs(res[0][1] / 180 - Math.round(res[0][1] / 180)) < 0.01) {
    const off = res[0][1];
    for (let i = 0; i < res.length - 1; i++) res[i][1] = fix(res[i][1] - off);
  }
  if (res[0][0] !== 0) res.unshift([0, rest]);
  else res[0][1] = rest;
  // Bỏ khung giữa trùng giá trị với hai bên.
  const slim = res.filter((p, i) => i === 0 || i === res.length - 1 || !(p[1] === res[i - 1][1] && p[1] === res[i + 1][1]));
  // Đoạn cuối về nghỉ: lò xo; đoạn có cú nhảy (dưới 50 ms): giữ tuyến tính; còn lại: ease in-out.
  return slim.map(([t, v], i) => {
    if (i === slim.length - 1) return [t, v, null];
    const next = slim[i + 1];
    const toRest = i === slim.length - 2 && Math.abs(v - rest) > step;
    const jump = next[0] - t <= 50 && Math.abs(next[1] - v) > scale * 0.3;
    return [t, v, toRest ? "spring:bouncy" : jump ? "0,0,1,1" : EASE];
  });
}

const src = JSON.parse(fs.readFileSync(SRC, "utf8"));
const only = (process.argv[2] ?? "").split(",").filter(Boolean);
const out = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
let kfIn = 0, kfOut = 0;
for (const [name, spec] of Object.entries(src)) {
  if (only.length && !only.includes(name)) continue;
  const dur = Math.round(spec.dur / 50) * 50;
  const parts = {};
  for (const [p, ch] of Object.entries(spec.parts ?? {})) {
    const part = { o: ch.o.replace(/-?\d+\.\d+/g, (x) => String(+(+x).toFixed(2))) };
    for (const [c, series] of Object.entries(ch)) {
      if (c === "o" || !CH[c]) continue;
      kfIn += series.length;
      const s = remakeChannel(series, c, spec.dur);
      if (s) { part[c] = s; kfOut += s.length; }
    }
    parts[p] = part;
  }
  out[name] = { dur, src: "Healing (lò xo, làm lại theo nhịp tham khảo)", kind: "remade", parts, ...(spec.tint ? { tint: spec.tint } : {}) };
}
fs.writeFileSync(OUT, JSON.stringify(Object.fromEntries(Object.entries(out).sort())) + "\n");
console.log(`remake: ${Object.keys(out).length} icon, ${kfIn} khung đo thành ${kfOut} keyframe -> ${path.relative(ROOT, OUT)}`);
