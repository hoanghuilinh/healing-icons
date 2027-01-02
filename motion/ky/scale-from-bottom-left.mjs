import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { bungRa, gon, lopGon, nen } from "./rect-layout-grid-3.mjs";
// Ô góc là chiếc lá non mọc từ góc dưới trái: ngọn chạy chéo lên phải, hai gốc trượt trên hai vách, hai mép lá cong lồi dần khi xoè. Khung chỉ vồng cạnh trên và cạnh phải, góc trên phải nhích theo ngọn; góc dưới trái không rời chỗ.
const di = ([x, y], [X, Y], l) => { const k = l / Math.hypot(X - x, Y - y); return [x + (X - x) * k, y + (Y - y) * k]; }, P = (p) => p.map(gon).join(" ");
/** Góc bo ở đỉnh v giữa hai hướng a và b, cách đỉnh r: [điểm vào, cung tới điểm ra]. */
const bo = (a, v, b, r) => { const p = di(v, a, r), q = di(v, b, r), R = gon(r * Math.tan(Math.acos(((p[0] - v[0]) * (q[0] - v[0]) + (p[1] - v[1]) * (q[1] - v[1])) / r / r) / 2)); return [P(p), `A${R} ${R} 0 0 1 ${P(q)}`]; };
/** Tay cầm của cạnh p q vồng ra ngoài b (bên trái hướng đi). */
const tay = (p, q, b) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(p[0] + q[0]) / 2 + (2 * b * (q[1] - p[1])) / l, (p[1] + q[1]) / 2 - (2 * b * (q[0] - p[0])) / l]; };
const canh = (c, p, b) => (b ? `Q${P(c)} ${p}` : `L${p}`);
// lui: 0 là đường giữa nét, 1 là mép ngoài; trai, day: vách trái và đáy; r0: góc bo ở góc neo (trống: nét hở, lúc động hai đầu lùi vào 0,3 cho khuất trong viền).
const la = (n, g, c, lui = 0, trai = 3.6667, day = 20.3333, r0 = 0) => {
  const e = !r0 && (n || g) ? 0.3 : 0, a = [trai + e, 13 - lui - g], v = [11 + lui + n, 13 - lui - n], b = [11 + lui + g, day - e], t1 = tay(a, v, c), t2 = tay(v, b, c), [p, q] = bo(t1, v, t2, 1.3333 + lui);
  return `M${P(a)}${canh(t1, p, c)}${q}${canh(t2, P(b), c)}${r0 ? `H${gon(trai + r0)}A${gon(r0)} ${gon(r0)} 0 0 1 ${gon(trai)} ${gon(day - r0)}Z` : ""}`;
};
// d: góc trên phải nhích ra; c: hai cạnh vồng.
const khungVong = (d, c, no = 0) => {
  const a = 3.6667 - no, b = 20.3333 + no, r = 2.6667 + no, tt = [a, a], tp = [b + d, a - d], dp = [b, b], dt = [a, b], t1 = tay(tt, tp, c), t2 = tay(tp, dp, c), [, A] = bo(dt, tt, t1, r), [p2, B] = bo(t1, tp, t2, r), [p3, C] = bo(t2, dp, dt, r), [p4, D] = bo(dp, dt, tt, r), [p1] = bo(dt, tt, t1, r);
  return `M${p1}${A}${canh(t1, p2, c)}${B}${canh(t2, p3, c)}${C}L${p4}${D}Z`;
};
/** ngon, goc: mốc ngọn và gốc; doi: mốc góc khung bật lại sau khi bị đội (ngọn tới gần góc khung là tự đội, khe giữ 1,1); vong: hai cạnh khung vồng bằng mấy phần quãng góc nhích; xoe: mép lá vồng lúc ngọn đi hết `xa`; khung: mốc cả hình. */
export const moLa = (dur, { ngon, goc, doi, vong, xoe, xa, nac, khung = { ty: "1L 0" } }) => {
  const [n, g, d] = [ngon, goc, doi].map((m) => doc("tx", m, dur)), them = { o: "12 12", up: "khung", tranh: Object.values(khung) };
  const A = dangNe(dur, "m", (t) => [nen(n(t)), nen(g(t))], nac.slice(0, 2), them), B = dangNe(dur, "k", (t) => [nen(Math.max(d(t), n(t) - 6.2))], [nac[2]], them);
  const L = (v, ...k) => { const x = bungRa(v[0]); return la(x, bungRa(v[1]), x > 0 ? (xoe * x) / xa : 0, ...k); }, V = ([q], no) => { const x = bungRa(q); return khungVong(x, x * vong, no); };
  const o = (c) => lopGon(A, (v) => L(v), "net", c), k = lopGon(B, (v) => V(v), "net");
  return {
    spec: spec(dur, { khung: { o: "12 12", ...khung }, ...A.bp, ...B.bp }, { tron: true }),
    ve: {
      outline: o(2) + k, "outline-duo": mo(0.3, lopGon(A, (v) => L(v, 0, 3.6667, 20.3333, 2.6667), "mang", 2)) + o(1) + k,
      fill: lopGon(A, (v) => L(v, 1, 3.6667, 20.3333, 2.6667), "mang", 2) + k,
      "fill-duo": mo(0.4, lopGon(B, (v) => V(v, 1), "mang", 2)) + lopGon(A, (v) => L(v, 1, 2.6667, 21.3333, 3.6667), "mang"),
    },
  };
};
export default {
  y: "Lá non bung ra: ô ở góc dưới trái nén mình xuống gốc, rồi ngọn nhọn đâm chéo vọt lên phải, hai mép xoè cong theo sau thành chiếc lá, đội cạnh trên và cạnh phải của khung vồng lên, lá căng đầy khung một nhịp, rồi rút về góc, hai cạnh khung bật lõm một chút rồi thẳng lại",
  ...moLa(900, {
    ngon: "130S -1.8, 165L -1.8, 335S 7.4, 470L 7.4, 690S -.7, 820S 0", goc: "130S -1.5, 185L -1.5, 395S 5.3, 470L 5.3, 690S -.59, 820S 0",
    doi: "470L 0, 640S -.35, 770S 0", vong: 0.85, xoe: 2.1, xa: 7.4, nac: [0.36, 0.32, 0.3],
  }),
};
