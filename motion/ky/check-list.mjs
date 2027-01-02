import { spec, net, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhanh, noiTich } from "./check-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { nacMin } from "./v-shaped-arrow-down.mjs";
// ===== Dấu tích gạt hai dòng: nhánh dài quay quanh khuỷu như cần gạt, lùa đầu dòng đi trước nó =====
// Dấu tích và hai dòng đổi dáng cùng lúc theo từng khung hình, đầu dòng tính thẳng từ chỗ nhánh dài đang đứng nên khe luôn đúng ở mọi tần số màn hình.
const E = [9.412, 18.996], A = [5.7573, 14.3653], B = [20.3333, 5.004], X = 3.6667, DONG = [[5, 13.3333], [9.6667, 9.3333]], so = (n) => `${+n.toFixed(2)}`.replace(/^(-?)0\./, "$1.");
const NGHI = "M5.7573 14.3653L9.412 18.996L20.3333 5.004", NGHI2 = "M13.3333 5H3.6667M9.3333 9.6667H3.6667";
const nhanhTich = ([x, y, ma, mb, cb]) => { const e = [E[0] + x, E[1] + y], d = (p) => [[p[0] + x, p[1] + y]]; return [e, nhanh(e, d(A), -1, ma, 0), nhanh(e, d(B), 1, mb, cb)]; };
const tich = (v) => (v.every((a) => !a) ? NGHI : noiTich(...nhanhTich(v))), dong = (k) => (k.every((a) => !a) ? NGHI2 : DONG.map(([y, b], i) => `M${so(b + k[2 * i + 1])} ${y}H${so(X + k[2 * i])}`).join(""));
const cach = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], u = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2))); return Math.hypot(p[0] - a[0] - u * d[0], p[1] - a[1] - u * d[1]); };
/** Đầu dòng phải lùi bao nhiêu để cách nhánh dài đúng `khe`. */
const nhuong = (v, [y, b], khe) => {
  const [e, , P] = nhanhTich(v), Q = P.length > 1 ? [e, ...P] : [e, P[0]], D = P.length > 1 ? Array.from({ length: 17 }, (_, i) => { const u = i / 16, w = 1 - u; return [0, 1].map((z) => w ** 3 * Q[0][z] + 3 * w * w * u * Q[1][z] + 3 * w * u * u * Q[2][z] + u ** 3 * Q[3][z]); }) : Q;
  let s = -12;
  while (s < 9 && D.every((p, i) => !i || cach([b + s, y], D[i - 1], p) >= 2 + khe)) s += 0.05;
  return s;
};
/** tichM: { x, y, ma, mb, cb } mốc của dấu tích (mb âm là quạt sang trái, cb dương là ngọn rê về phải); troi: mốc hai dòng tự trôi sau khi bị gạt; vach: dòng chỉ lùi trái được tới đây, lùi nữa thì bị dồn ngắn; bỏ trống thì dòng giữ nguyên độ dài và dời bằng transform (nhẹ hơn). */
export const gatDong = (dur, tichM, troi, vach, nac = [0.3, 0.3, 2, 1.2, 2.5], khe = 0.82) => {
  const T = ["x", "y", "ma", "mb", "cb"].map((k) => doc("tx", tichM[k], dur)), g = troi.map((m) => doc("tx", m, dur)), P = dangNe(dur, "v", nacMin(dur, T, nac, [0.06, 0.06, 0.7, 0.3, 0.7], 0.72), [0.02, 0.02, 0.1, 0.1, 0.1]);
  const dau = (i) => (t) => Math.min(g[i](t), t > dur * 0.62 ? 9 : nhuong(T.map((f) => f(t)), DONG[i], khe)), D = [dau(0), dau(1)], ta = lopDang(P, tich, "net");
  let bp, do2;
  if (vach === undefined) {
    // Lúc bị lùa thì nhảy bậc ngay trước lúc dấu tích đổi dáng (mốc đổi của dangNe), lúc trôi về thì chạy liên tục.
    const W = dangNe(dur, "w", (t) => [Math.round(Math.min(t, dur * 0.56) * 0.06)], [1]), N = W.hinh.map(([k, [i]]) => [W.bp[k].op[0] === "0" && i ? parseFloat(/([\d.]+)L 0, [\d.]+L 1/.exec(W.bp[k].op)[1]) : 0, i / 0.06]).sort((a, b) => a[0] - b[0]);
    const moc = (d) => { const M = []; let cu = 0; for (const [s, t] of N) { const v = +d(t).toFixed(2); if (Math.abs(v - cu) > 0.04) M.push([s - 1.4, cu], [s - 0.9, v]), cu = v; } for (let t = dur * 0.56 + 25; t < dur * 0.93; t += 16.7) M.push([t, +d(t).toFixed(2)]); return [...M, [dur * 0.94, 0]].map(([t, v]) => `${+t.toFixed(2)}L ${v}`).join(", "); };
    bp = { da: { o: "3.6667 5", tx: moc(D[0]) }, db: { o: "3.6667 9.6667", tx: moc(D[1]) } };
    do2 = (c) => net("da", "M3.6667 5H13.3333", c) + net("db", "M3.6667 9.6667H9.3333", c);
  } else {
    const f = D.flatMap((d) => [(t) => Math.max(vach - X, d(t)), d]), W = dangNe(dur, "w", nacMin(dur, f, [0.3, 0.3, 0.3, 0.3], [0.1, 0.1, 0.1, 0.1], 0.7), [0.01, 0.01, 0.01, 0.01]);
    bp = W.bp; do2 = (c) => lopDang(W, dong, "net", c);
  }
  return { spec: spec(dur, { ...bp, ...P.bp }, { tron: true }), ve: { outline: do2(2) + ta, "outline-duo": do2(1) + ta, fill: do2(2) + ta, "fill-duo": mo(0.4, do2(2)) + ta } };
};
export default {
  y: "Cần gạt: dấu tích nhún khuỷu ngả nhánh dài sang phải lấy đà, rồi xô sang trái quạt nhánh dài lùa đầu dòng trên trước, đầu dòng dưới sau, hai dòng bị dồn ngắn lại sát lề, ngọn mềm rê sau vẩy tới, rồi nhánh dài đánh trả về phải quá tay, hai dòng giãn ra trôi về chỗ",
  ...gatDong(900, {
    x: "150S .5, 185L .5, 370S -2.8, 430L -2.8, 620S .3, 780G 0", y: "150S .8, 185L .8, 340S 0", ma: "150S 4, 185L 4, 370S -6, 430L -6, 620S 2, 780G 0",
    mb: "150S 4, 185L 4, 370S -18, 430L -18, 630S 3, 790G 0", cb: "185L 0, 285S 12, 400S 0, 440L 0, 530S -7, 650S 3, 800G 0",
  }, ["330L 0, 400S -4, 465L -4, 690S .3, 830G 0", "350L 0, 420S -2.4, 490L -2.4, 720S .25, 850G 0"], 1.15),
};
