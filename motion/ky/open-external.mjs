import { spec, mo, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { doi } from "./focus.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { boGoc } from "./merge-2.mjs";
// ===== Tờ trước là miếng dán: mũi tên đội góc trên phải bóc nó khỏi tờ sau =====
// Mọi quãng tính trên mỗi trục, dương là về phía trên phải: a góc trên phải, b hai góc bên, c góc dưới trái của tờ trước (góc còn dính thì tụt lại). Tờ trước là một đường liền, mỗi độ giãn một dáng.
const s = (n) => +n.toFixed(2), B = 2.6667, T = { chop: [17, 7], canh: [[13, 7], [17, 11]], duoi: [12, 12] };
const to = ([u, v]) => boGoc([[7.6667, 3], [21 + u, 3 - u], [21, 16.3333], [7.6667 + v, 16.3333 - v]], [B, B, B, B], B, true);
/** Tờ sau hở góc: hai đầu nét dài tới đúng mép tờ trước, e là quãng tờ trước đã dạt ra. */
const sau = ([e]) => `M16.33 ${s(16.3333 - e)}V18.33A2.67 2.67 0 0 1 13.67 21H5.67A2.67 2.67 0 0 1 3 18.33V10.33A2.67 2.67 0 0 1 5.67 7.67H${s(7.6667 + e)}`;
const SAU = "M5.67 7.67H13.67A2.67 2.67 0 0 1 16.33 10.33V18.33A2.67 2.67 0 0 1 13.67 21H5.67A2.67 2.67 0 0 1 3 18.33V10.33A2.67 2.67 0 0 1 5.67 7.67Z";
/** a, b, c như trên; lui: tờ sau giật lùi về dưới trái; ten: mốc mũi tên (mui, duoi dọc đường chéo). */
export const boc = (dur, { a, b, c, lui }, ten) => {
  const [A, M, C, L] = [a, b, c, lui].map((m) => doc("tx", m, dur)), P = dangNe(dur, "t", (t) => [A(t) - M(t), C(t) - M(t)], [0.2, 0.2], { up: "truoc", tranh: [b] });
  const ho = (t) => { const r = L(t), m = M(t), v = C(t) - m, f = Math.min(1, Math.max(0, (4.6667 + r + m) / (13.3333 - v))); return m + v * f + r; }, Q = dangNe(dur, "s", (t) => [ho(t)], [0.3], { up: "nen", tranh: [lui] });
  const vien = lopDang(P, to, "net") + lopDang(Q, sau, "net"), dac = (c) => lopDang(P, to, "dac", c), che = (w) => dac("#000").replace('stroke-width="2"', `stroke-width="${w}"`);
  const tam = (c) => `<path ${c === 2 ? 'data-color="color-2" ' : ""}data-part="nen" stroke-width="2" style="fill:${c === 2 ? "var(--hi-c2,currentColor)" : "currentColor"};stroke:${c === 2 ? "var(--hi-c2,currentColor)" : "currentColor"}" d="${SAU}"/>`;
  return {
    spec: spec(dur, { ...P.bp, ...Q.bp, truoc: { o: "12 12", tx: b, ty: doi(b, (v) => -v) }, nen: { o: "12 12", tx: doi(lui, (v) => -v), ty: lui }, ...nhe(tenKeo(dur, T, ten)) }, { tron: true }),
    ve: {
      outline: vien + veTen(T, 2), "outline-duo": mo(0.3, lopDang(P, to, "mang", 2)) + vien + veTen(T, 1),
      fill: khoet(che(6), tam(2), "s") + khoet(veTen(T, 1, (p, d, x) => netDen(p, d, 2, x)), dac(1), "t"),
      "fill-duo": mo(0.4, dac(2)) + khoet(che(2), tam(2), "s") + veTen(T, 1),
    },
  };
};
export default {
  y: "Tờ trước là miếng dán đè trên tờ sau: mũi tên lùi lấy đà ép cả tờ dán xuống, rồi húc vào góc trên phải kéo góc ấy nhọn ra trước, góc dưới trái còn dính lôi tờ sau theo một chút rồi bựt ra, tờ sau bật lùi, hai tờ hở hẳn nhau, rồi tờ dán vỗ về chỗ",
  ...boc(900, {
    a: "160S -1.1, 266.7L -1.1, 375O 1.6, 470S 1.5, 490L 1.5, 690G -.3, 830G 0", b: "160S -1.1, 272L -1.1, 395O 1.5, 490L 1.5, 690G -.3, 830G 0", c: "160S -1.1, 325L -1.1, 430O 1.5, 490L 1.5, 690G -.3, 830G 0",
    lui: "283L 0, 328S -.5, 430O 1.6, 500L 1.5, 660S 0, 725O .45, 850S 0",
  }, {
    mui: "160S -3, 205L -3, 266.7F .68, 390O 4.1, 420L 4.1, 690G -.6, 830G 0", duoi: "160S -2, 210L -2, 285F .4, 400O 3.2, 440L 3.2, 700G -.5, 840G 0",
  }),
};
