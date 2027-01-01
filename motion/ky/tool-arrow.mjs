import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== tool-arrow: công cụ vẽ mũi tên. Gốc ghim ở góc dưới trái, đầu tam giác bị nắm kéo đi =====
// Cả hình xoay quanh gốc (`tay`, transform); trong đó mỗi dáng q = [c, l] là một đường cong thật: c là độ cong của thân (dương: đầu quặt theo chiều kim đồng hồ), l là thân dài thêm. Tam giác (`dau`) luôn nối tiếp hướng cuối thân.
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), G = [3.6667, 20.3333], N = 16.9177, CAO = 6.6525, NUA = 3.3262, K = Math.SQRT1_2, RAD = Math.PI / 180;
/** Từ (dọc thân, lệch phải) ra toạ độ khung. */
const P = (u, v) => [G[0] + (u + v) * K, G[1] + (v - u) * K].map((x) => +x.toFixed(2));
/** Các điểm tuyệt đối thành "M... l..." tương đối, làm tròn không dồn sai số. */
const noi = (c, [[x, y], ...d]) => { let p = [x, y]; return `M${s(x)} ${s(y)}${c}${d.map((q) => [s(q[0] - (c === "q" ? x : p[0])), s(q[1] - (c === "q" ? y : p[1]))].join(" ") + ((p = q), "")).join(" ")}`.replace(/ -/g, "-"); };
const cuoi = ([c, l]) => { const a = Math.atan2(4 * c, N + l); return { x: N + l - Math.abs(c) * 0.25, h: [Math.cos(a), Math.sin(a)] }; };
const than = (q) => { const { x } = cuoi(q); return q[0] ? noi("q", [P(0, 0), P(x / 2, -2 * q[0]), P(x, 0)]) : noi("l", [P(0, 0), P(x, 0)]); };
const DAU = `${noi("l", [P(N, -NUA), P(N + CAO, 0), P(N, NUA)])}Z`, GOC = P(N, 0);
/** r: quay quanh gốc (độ, dương là xuống phải); cong: độ cong thân; dai: thân dài thêm. */
export const keoDau = (dur, { r, cong, dai }, nac = [0.2, 0.2]) => {
  const C = doc("tx", cong, dur), L = doc("tx", dai, dur), f = (t) => [C(t), L(t)], F = dangNe(dur, "a", giuNac(dur, f, nac), [0.01, 0.01], { up: "tay", tranh: [r] });
  // Tam giác chạy liền bằng transform: chân nó chỉ trượt dọc thân nên không hở với dáng thân đang hiện.
  const dau = khung(dur, GOC.join(" "), "tay", (t) => { const { x, h: [a, b] } = cuoi(f(t)), d = (x - N) * K; return { tx: d, ty: -d, r: Math.atan2(b, a) / RAD }; });
  const T = (c) => lopDang(F, than, "net", c), D = (c) => net("dau", DAU, c);
  return {
    spec: spec(dur, { tay: { o: G.join(" "), r }, ...F.bp, ...nhe({ dau }) }, { tron: true }),
    ve: {
      outline: T(2) + D(1), "outline-duo": T(1) + mo(0.3, mang("dau", DAU, 2)) + D(1),
      fill: T(2) + D(1) + mang("dau", DAU), "fill-duo": mo(0.4, T(2)) + D(1) + mang("dau", DAU),
    },
  };
};
export default {
  y: "Công cụ vẽ mũi tên: gốc ghim chặt ở góc dưới trái, đầu tam giác nhích lên rồi bị nắm kéo quét xuống bên phải, thân dẻo cong trễ theo sau, dừng ngắm một nhịp, rồi thân bật thẳng, đầu mũi hít phắt về đúng đường chéo, quá một chút rồi yên",
  ...keoDau(880, {
    r: "130S -4, 160L -4, 375S 21, 430S 22, 560S -4.5, 700S 1.2, 810S 0",
    cong: "130S -.5, 165L -.5, 270S -1.9, 380S .6, 430L .6, 500S 2, 590S -1.1, 730S 0",
    dai: "130S -.6, 165L -.6, 380S -3.6, 430L -3.6, 560S .5, 700S 0",
  }),
};
