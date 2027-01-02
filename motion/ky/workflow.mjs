import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Phản ứng dây chuyền: quả cầu húc đầu dây, sức đẩy chạy qua khúc trên, cột giữa, khúc dưới tới mũi =====
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), Y1 = 6.3333, Y2 = 17.6667, X = 13.6667, R = 2.6667, K = 0.4477, NGHI = "M11 6.3333c1.4728 0 2.6667 1.1939 2.6667 2.6667v6c0 1.4728 1.1939 2.6667 2.6667 2.6667h5";
/** q = [a, t, d, m]: đầu dây, chân trên, chân dưới của cột, mũi dời sang phải. Cột nghiêng thì hai góc bo vẫn nối liền hướng, nét luôn dày 2. */
const day = (q) => {
  if (q.every((v) => !v)) return NGHI;
  const [a, t, d, m] = q, p = [X + t, Y1], r = [X + d, Y2], l = Math.hypot(r[0] - p[0], r[1] - p[1]), u = [(r[0] - p[0]) / l, (r[1] - p[1]) / l], c = (...v) => v.map(s).join(" "), e = Math.min(R, 21.1667 + m - r[0]), x0 = Math.min(11 + a, p[0] - R);
  return `M${c(x0, Y1)}H${s(p[0] - R)}C${c(p[0] - R * K, Y1, p[0] + u[0] * R * K, Y1 + u[1] * R * K, p[0] + u[0] * R, Y1 + u[1] * R)}L${c(r[0] - u[0] * R, Y2 - u[1] * R)}C${c(r[0] - u[0] * R * K, Y2 - u[1] * R * K, r[0] + e * K, Y2, r[0] + e, Y2)}H${s(21.1667 + m)}`;
};
const CAU = "M5 9A2.6667 2.6667 0 1 0 5 3.6667A2.6667 2.6667 0 1 0 5 9Z", DIA = "M5 10A3.6667 3.6667 0 1 0 5 2.6667A3.6667 3.6667 0 1 0 5 10Z";
/** cau: mốc quả cầu; dau, tren, duoi, mui: bốn chỗ của dây; cup: cánh mũi khép về thân (độ). */
export const domino = (dur, { cau, dau, tren, duoi, mui, cup }, nac = [0.25, 0.25, 0.25, 0.25]) => {
  const F = [dau, tren, duoi, mui].map((m) => doc("tx", m, dur)), tao = () => giuNac(dur, (t) => F.map((f) => f(t)), nac), day_ = tao(), P = dangNe(dur, "n", tao(), [0.05, 0.05, 0.05, 0.05]), C = doc("r", cup, dur), canh = (h) => khung(dur, "21.6667 17.6667", undefined, (t) => ({ tx: F[3](t), r: h * C(t) }));
  // Quả cầu chỉ chạm đầu dây chứ không lấn vào: giữ khe với cả dáng ngay trước và ngay sau.
  const Q = Array.from({ length: Math.ceil(dur * 0.06) + 2 }, (_, i) => day_(Math.min((i * 50) / 3, dur))), M = doc("tx", cau, dur), lan = khung(dur, "5 6.3333", undefined, (t) => { const i = Math.round(t * 0.06); return { tx: Math.min(M(t), ...[Q[Math.max(0, i - 1)], Q[i], Q[i + 1]].map(([a, u]) => Math.min(a, u) + 0.73)) }; });
  const d = (c) => lopDang(P, day, "net", c) + net("canhA", "M21.6667 17.6667L18 14") + net("canhB", "M21.6667 17.6667L18 21.3333");
  return {
    spec: spec(dur, { ...P.bp, ...nhe({ cau: lan, canhA: canh(-1), canhB: canh(1) }) }, { tron: true }),
    ve: { outline: d(1) + net("cau", CAU, 2), "outline-duo": mo(0.3, mang("cau", CAU, 2)) + d(1) + net("cau", CAU), fill: d(1) + mang("cau", DIA, 2), "fill-duo": mo(0.4, mang("cau", DIA, 2)) + d(1) },
  };
};
export default {
  y: "Phản ứng dây chuyền: quả cầu lăn lùi lấy đà rồi húc vào đầu dây, khúc trên bị dồn tới, cột giữa đổ nghiêng như quân cờ rồi chân cột trượt theo, đẩy mũi tên vọt ra, rồi sức bật dội ngược về từng khúc, quả cầu lăn về chỗ",
  ...domino(900, {
    cau: "150S -1.1, 180L -1.1, 265F .73, 268L 4.6, 480L 4.6, 700S -.3, 840S 0", dau: "262L 0, 315L 1.5, 400O 3.5, 480L 3.5, 680S -.3, 810S 0", tren: "262L 0, 315L 1.5, 410O 3.6, 490L 3.6, 690S -.5, 820S 0",
    duoi: "180S -.2, 300L -.2, 450S 1.8, 510L 1.8, 710S -.5, 840S 0", mui: "180S -.3, 240L -.3, 420S 1.1, 520L 1.1, 720S -.35, 860S 0", cup: "290L 0, 380S 8, 470O -6, 540L -6, 700S 0",
  }),
};
