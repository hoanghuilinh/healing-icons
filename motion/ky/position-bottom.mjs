import { spec, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// ===== Dùng chung cho position-bottom, -bottom-left, -bottom-right: ô đặc và hàng chấm quanh khung =====
// Chấm là hạt gắn lò xo: chỉ nhúc nhích khi bị ô đẩy tới sát (khe SAT), đẩy dồn được chấm kế bên, hết bị đẩy thì bật về.
const V = [3.6667, 7.8333, 12, 16.1667, 20.3333], SAT = 0.6, BO = 1.3333, s = (v, n) => `${+v.toFixed(n)}`.replace(/^(-?)0\./, "$1.");
/** Mười sáu chỗ của chấm, tên theo cột và hàng: c03 là cột 0 hàng 3. */
const CHO = Object.fromEntries([0, 1, 2, 3, 4].flatMap((i) => [0, 1, 2, 3, 4].filter((j) => i % 4 === 0 || j % 4 === 0).map((j) => [`c${i}${j}`, [V[i], V[j]]])));
const tron = ([x, y]) => `M${s(x - 1, 4)} ${s(y, 4)}a1 1 0 1 1 2 0a1 1 0 1 1-2 0Z`;
/** Ô theo đường giữa nét: l, t, r, b là mỗi cạnh lùi vào trong; k: bụng trên và dưới cùng cong xuống (âm là cong lên). */
const oVe = ([x1, y1, x2, y2]) => ([l, t, r, b, k]) => {
  const n = l || t || r || b || k ? 1 : 4, X = x1 + l, Y = y1 + t, w = +(x2 - r - X).toFixed(n), h = +(y2 - b - Y).toFixed(n), o = Math.min(BO, w / 2, h / 2), p = (...a) => a.map((v, i) => (i && !/^-/.test(s(v, n)) ? " " : "") + s(v, n)).join(""), e = w - 2 * o, m = (k * 4) / 3;
  const canh = (d) => (k ? `c${p(d * e * 0.36, m, d * e * 0.64, m, d * e, 0)}` : `h${p(d * e)}`), L = Math.hypot(e * 0.36, m), g = 0.5523 * o, gx = (g * e * 0.36) / L, gy = (g * m) / L;
  // Góc bo: tấm thẳng thì là cung tròn; tấm cong thì đầu góc nằm trên hướng của cạnh cong (ngang: góc đi ra từ cạnh ngang) nên không gãy khúc.
  const goc = (i, j, ngang) => (k ? `c${ngang ? p(i * gx, -gy, i * o, j * (o - g), i * o, j * o) : p(0, j * g, i * (o - gx), j * o - gy, i * o, j * o)}` : `a${p(o, o)} 0 0 1 ${p(i * o, j * o)}`);
  return `M${p(X + o, Y)}${canh(1)}${goc(1, 1, true)}v${p(h - 2 * o)}${goc(-1, 1)}${canh(-1)}${goc(-1, -1, true)}v${p(2 * o - h)}${goc(1, -1)}Z`;
};
/** Rơi nhanh dần đều từ a (lúc t1) xuống b (lúc t2): dãy mốc thẳng, bước cuối chỉ gấp đôi trung bình (đường F dồn hết vào một khung). */
export const roi = (t1, a, t2, b) => Array.from({ length: 7 }, (_, i) => `${(t1 + ((t2 - t1) * (i + 1)) / 7).toFixed(1)}L ${+(a + (b - a) * ((i + 1) / 7) ** 1.9).toFixed(3)}`).join(", ");
/** Ghi một hàm thành dãy mốc, bỏ mốc nào nối thẳng cũng ra (lệch dưới sai). Lấy mẫu 5,5 ms để chấm không khởi hành sớm hơn lúc bị chạm. */
const gon = (f, dur, sai) => {
  const N = Math.round(dur / 5.5), m = Array.from({ length: N + 1 }, (_, i) => [(dur * i) / N, f((dur * i) / N)]), giu = new Set([0, m.length - 1]);
  const chia = (a, b) => { let tot = sai, c = -1; for (let i = a + 1; i < b; i++) { const e = Math.abs(m[i][1] - m[a][1] - ((m[b][1] - m[a][1]) * (m[i][0] - m[a][0])) / (m[b][0] - m[a][0])); if (e > tot) { tot = e; c = i; } } if (c > 0) { giu.add(c); chia(a, c); chia(c, b); } };
  chia(0, m.length - 1);
  return [...giu].sort((a, b) => a - b).map((i) => `${m[i][0].toFixed(1)}L ${m[i][1]}`).join(", ");
};
/** Chạy thử các chấm: mỗi ms, chấm bị lò xo kéo về, rồi bị ô và chấm kế bên đẩy ra cho đủ khe. loXo: { w: nhịp, z: hãm, thang: chấm chỉ chạy dọc, sai: dung sai khi gọn mốc }. */
const chayCham = (dur, hop, ten, G, mep, { w = 0.021, z = 0.42, het = 0.9, thang = false, sai = 0.03 }) => {
  const D = Object.fromEntries(ten.map((n) => [n, { o: CHO[n], p: [0, 0], v: [0, 0], ghi: [[0, 0]], dong: false }])), N = Math.ceil(dur), [gx, gy] = G.goc;
  for (let t = 1; t <= N; t++) {
    const q = (G.r(t) * Math.PI) / 180, C = Math.cos(q), S = Math.sin(q), [l, tr, r, b] = mep(t), x1 = hop[0] + l, y1 = hop[1] + tr, x2 = hop[2] - r, y2 = hop[3] - b, cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
    const day = (d, nx, ny, sau) => { if (thang) { if (Math.abs(ny) < 0.3) return; sau = Math.min(1.5, sau / Math.abs(ny)); nx = 0; ny = Math.sign(ny); } d.p[0] += nx * sau; d.p[1] += ny * sau; const u = d.v[0] * nx + d.v[1] * ny, can = Math.min(sau, 0.12); if (u < can) { d.v[0] += (can - u) * nx; d.v[1] += (can - u) * ny; } d.dong = true; };
    for (const d of Object.values(D)) for (const i of [0, 1]) { d.v[i] += -w * w * d.p[i] - 2 * z * w * d.v[i]; d.p[i] += d.v[i]; }
    for (let lan = 0; lan < 4; lan++) {
      for (const d of Object.values(D)) {
        const X = d.o[0] + d.p[0] - gx - G.x(t), Y = d.o[1] + d.p[1] - gy - G.y(t), a = X * C + Y * S + gx - cx, e = -X * S + Y * C + gy - cy, hx = (x2 - x1) / 2 - BO, hy = (y2 - y1) / 2 - BO;
        const ux = Math.max(-hx, Math.min(hx, a)), uy = Math.max(-hy, Math.min(hy, e)), kx = a - ux, ky = e - uy, xa = Math.hypot(kx, ky) || 1e-6, khe = xa - BO - 1 - 1; // trừ bo góc, nửa nét và bán kính chấm
        if (khe < SAT) { const nx = kx / xa, ny = ky / xa; day(d, nx * C - ny * S, nx * S + ny * C, SAT - khe); }
      }
      const A = Object.values(D);
      for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) { const dx = A[j].o[0] + A[j].p[0] - A[i].o[0] - A[i].p[0], dy = A[j].o[1] + A[j].p[1] - A[i].o[1] - A[i].p[1], xa = Math.hypot(dx, dy), th = 2 + SAT - xa; if (th > 0) { day(A[j], dx / xa, dy / xa, th / 2); day(A[i], -dx / xa, -dy / xa, th / 2); } }
    }
    for (const d of Object.values(D)) d.ghi.push([...d.p]);
  }
  const hm = (t) => Math.min(1, Math.max(0, (dur - t) / (dur * (1 - het)))); // những ms cuối tắt hẳn về chỗ nghỉ
  const g = (d, i) => gon((t) => { const a = Math.min(N, Math.floor(t)), v = d.ghi[a][i] + (d.ghi[Math.min(N, a + 1)][i] - d.ghi[a][i]) * (t - a); return +(v * hm(t)).toFixed(2); }, dur, sai);
  return Object.fromEntries(Object.entries(D).filter(([, d]) => d.dong).map(([n, d]) => [n, { o: d.o.join(" "), ...(thang ? {} : { tx: g(d, 0) }), ty: g(d, 1) }]));
};
/** H: { hop: [x1, y1, x2, y2] đường giữa nét của ô, cham: tên các chấm }. o: mốc cả ô (o, tx, ty, r); dang: mốc l, t, r, b, k; loXo: độ nẩy của chấm. */
export const datO = (dur, H, { o, dang, loXo = {}, nac = 0.4 }) => {
  const { o: goc = `${(H.hop[0] + H.hop[2]) / 2} ${(H.hop[1] + H.hop[3]) / 2}`, deu, ...moc } = o, d = (k, m) => (m ? doc(k, m, dur) : () => 0), f = ["l", "t", "r", "b", "k"].map((n) => d("tx", dang[n])), mep = (t) => f.map((g) => g(t));
  const P = dangNe(dur, "o", mep, [nac, nac, nac, nac, 0.45], { o: goc, up: "ca", tranh: Object.values(moc) }), ve = oVe(H.hop), lop = (k, c) => lopDang(P, ve, k, c);
  const C = chayCham(dur, H.hop, H.cham, { goc: goc.split(" ").map(Number), x: d("tx", moc.tx), y: d("ty", moc.ty), r: d("r", moc.r) }, mep, loXo), hat = (c) => H.cham.map((n) => mang(C[n] ? n : "nen", tron(CHO[n]), c)).join("");
  return { spec: spec(dur, { ca: { o: goc, ...(deu ? { deu } : {}), ...moc }, ...P.bp, ...C }, { tron: true }), ve: { outline: hat(1) + lop("net", 2), "outline-duo": mo(0.3, lop("mang", 2)) + hat(1) + lop("net"), fill: hat(1) + lop("dac", 2), "fill-duo": mo(0.4, hat(2)) + lop("dac") } };
};
export const H = { hop: [3.6667, 15.6667, 20.3333, 20.3333], cham: ["c00", "c10", "c20", "c30", "c40", "c01", "c41", "c02", "c42"] };
export default {
  y: "Nhảy nện sàn: tấm nặng ở đáy lún xuống, bật thẳng lên húc hai cột chấm dồn sát vào nhau, rồi rơi phịch xuống đáy bẹp dí, chấm hai bên rơi theo nẩy lóc cóc, tấm phồng lại và nằm yên",
  ...datO(900, H, {
    loXo: { thang: true },
    o: { o: "12 21.3333", ty: `130S .3, 165L .3, 320O -4.1, 355L -4.1, ${roi(355, -4.1, 475, 1.3)}, 540L 1.3, 680S -.4, 810S 0` },
    dang: { t: "130S 1, 165L 1, 250S 0, 470L 0, 515O 1.7, 560L 1.7, 680S -.4, 800S 0", l: "470L 0, 515O -.8, 560L -.8, 680S 0", r: "470L 0, 515O -.8, 560L -.8, 680S 0", k: "165L 0, 230S -.9, 340S 0, 420S .9, 475L 0" },
  }),
};
