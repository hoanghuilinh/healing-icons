import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac, tenNe } from "./open-external.mjs";
import { KHUNG, KHUNG1, tenO } from "./square-move-obj-up-left.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Thổi phi tiêu: ô phồng má ngậm hơi rồi tóp phắt lại, hơi bắn mũi tên đi, phòng giật lùi =====
const T = { chop: [16.3333, 7.6667], canh: [[16.3333, 12], [12, 7.6667]], duoi: [12.3333, 11.6667] }, s = (n) => `${+n.toFixed(2)}`;
/** Hai cạnh rời tường của ô, góc phòng ở (xw, yw), ô cao H lúc nghỉ, góc bo r, chân tường bo q; a: ô nở ra (âm là tóp vào). Phồng thì mỗi cạnh là một cung tròn lồi đều, đỉnh ở giữa cạnh, nối liền tiếp tuyến với góc và chân. */
const canh = (xw, yw, H, r, q) => ([a]) => {
  const p = Math.max(0, a), h = H + (a > 0 ? 0.4 * a : a), b = 0.6 * p, R = r + 0.5 * p;
  let c = h - R - q, g = 0;
  for (let i = 0; i < 20; i++) { g = 2 * Math.atan((2 * b) / c); c = h - R * Math.cos(g) + R * Math.sin(g) - q * (1 - Math.sin(g)); }
  const Q = b ? c / 2 / Math.sin(g) : 0, x0 = q * (1 - Math.sin(g)), x1 = x0 + c, P = (x, y) => `${s(xw + x)} ${s(yw - y)}`, cung = (k, x, y) => (k ? `A${s(k)} ${s(k)} 0 0 1 ${P(x, y)}` : `L${P(x, y)}`), v = h - q * Math.cos(g);
  return `M${xw} ${s(yw - v)}${q ? cung(q, x0, h) : ""}${cung(Q, x1, h)}${cung(R, h, x1)}${cung(Q, h, x0)}${q ? `A${q} ${q} 0 0 1 ${s(xw + v)} ${yw}` : ""}`;
};
const N = canh(3.6667, 20.3333, 6.6667, 1.3333, 1.3333), L = canh(5.3333, 18.6667, 6.6667, 1.3333, 1.3333), D = canh(2.6667, 21.3333, 9.3333, 2.3333, 0);
const HO = "M3.6667 15A1.3333 1.3333 0 0 1 5 13.6667H9A1.3333 1.3333 0 0 1 10.3333 15V19A1.3333 1.3333 0 0 1 9 20.3333";
const net_ = (q) => (q[0] ? N(q) : HO), long = (q) => `${net_(q)}H6.3333A2.6667 2.6667 0 0 1 3.6667 17.6667Z`;
const lo = (q) => `${L(q)}H6.6667A1.3333 1.3333 0 0 1 5.3333 17.3333Z`, dac = (q) => `${D(q)}H6.3333A3.6667 3.6667 0 0 1 2.6667 17.6667Z`;
/** hoi: góc trên phải của ô nở ra (mỗi trục); ten: mốc mũi tên, đuôi luôn cách ô ít nhất khe; h: cả khối. */
export const thoiTieu = (dur, { hoi, ten, h, khe = 0.75, nac = 0.4 }) => {
  const H = doc("tx", hoi, dur), F = dangNe(dur, "o", giuNac(dur, (t) => [H(t)], [nac]), [0.05], { tranh: Object.values(h) }), M = tenO(T, [1, -1]);
  return {
    spec: spec(dur, { root: { o: "12 12", ...h }, ...F.bp, ...nhe(tenNe(dur, T, ten, [{ P: F, ve: (q) => net_(q), dau: "duoi" }], khe).bp) }, { tron: true }),
    ve: {
      outline: net("khung", KHUNG) + lopDang(F, net_, "net") + veTen(T, 2), "outline-duo": mo(0.3, khoet(lopDang(F, long, "mang", "#000"), mang("khung", KHUNG, 2))) + net("khung", KHUNG) + lopDang(F, net_, "net") + veTen(T, 1),
      fill: khoet(lopDang(F, lo, "mang", "#000") + M.fill, mang("khung", KHUNG1)), "fill-duo": mo(0.4, mang("khung", KHUNG1, 2)) + lopDang(F, dac, "mang") + M.duo,
    },
  };
};
export default {
  y: "Thổi phi tiêu: ô ở góc phòng hít hơi phồng má, mũi tên bị kéo lùi về miệng ô, ngậm một nhịp, rồi ô tóp phắt lại phụt mũi tên vọt lên góc trên phải, căn phòng giật lùi về phía ô vì sức thổi, ô thở ra phập phồng một cái rồi yên",
  ...thoiTieu(880, {
    hoi: "165S 1.3, 212L 1.3, 300O -2.1, 400L -2.1, 560S .7, 720S 0",
    ten: { mui: "165S -.9, 218L -.9, 318O 1.85, 420L 1.85, 620S -.3, 770S 0", duoi: "165S -.4, 226L -.4, 350O 2.9, 420L 2.9, 630S -.25, 780S 0", cup: "165S -4, 218L -4, 318O 5, 420L 5, 620S 0" },
    h: { tx: "222L 0, 322O -1.7, 375L -1.7, 560S .6, 740S 0", ty: "222L 0, 322O 1.7, 375L 1.7, 560S -.5, 740S 0", r: "222L 0, 322O -4, 375L -4, 560S 1.4, 740S 0" },
  }),
};
