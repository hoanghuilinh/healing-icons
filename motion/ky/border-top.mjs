import { spec, net } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { luoi, nhan, veVien } from "./border-bottom.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Mành hạt treo dưới đòn: đòn nghiêng quanh giữa, các chuỗi hạt vẫn rủ thẳng đứng nên tụt, trồi theo đầu đòn =====
const C = luoi((c, r) => r === 0), RAD = Math.PI / 180, s = (n) => +n.toFixed(2);
/** Gộp nhiều dãy mốc cùng thời điểm thành một, giá trị mới là f(các giá trị), dời muộn đi tre ms. */
export const gopMoc = (ms, f, tre = 0) => { const [A, ...B] = ms.map((m) => m.split(", ").map((x) => /^([\d.]+)([A-Z]) (.+)$/.exec(x))); return (tre ? `${tre}L 0, ` : "") + A.map(([, t, e, v], i) => `${+(+t + tre).toFixed(1)}${e} ${+f(+v, ...B.map((b) => +b[i][3])).toFixed(2) + 0}`).join(", "); };
/** nghieng: mốc góc đòn (dương là đầu phải chúc xuống); dat: mốc đòn dạt ngang; gian: mốc chuỗi hạt giãn dài thêm ở hàng cuối (ba dãy cùng thời điểm); tre: [hàng đầu đi sau đòn, mỗi hàng đi sau hàng trên] bao nhiêu ms. */
export const manh = (dur, { nghieng, dat, gian = nhan(dat, 0), tre }) => {
  const R = doc("tx", nghieng, dur), T = doc("tx", dat, dur), G = doc("tx", gian, dur), lau = (r) => tre[0] + (r - 1) * tre[1], Z = lau(4);
  const P = dangNe(dur, "n", giuNac(dur, (t) => [R(t), R(t - Z), T(t), T(t - Z), G(t - Z)], [3, 3, 0.55, 0.55, 0.55]), [0.01, 0.01, 0.01, 0.01, 0.01]);
  const nen = ([a, b, c, d, e]) => { const p = (g, x, y, h) => `${s(12 + h * 8.667 * Math.cos(g * RAD) + x)} ${s(y + h * 8.667 * Math.sin(g * RAD))}`; return `M${p(a, c, 3.333, 1)}L${p(a, c, 3.333, -1)}L${p(b, d, 20.667 + e, -1)}L${p(b, d, 20.667 + e, 1)}Z`; };
  const hat = ({ x, y, r }) => ({ o: `${x} ${y}`, tx: gopMoc([nghieng, dat], (g, d) => d + (x - 12) * (Math.cos(g * RAD) - 1), lau(r)), ty: gopMoc([nghieng, gian], (g, d) => (x - 12) * Math.sin(g * RAD) + (d * r) / 4, lau(r)) });
  return {
    spec: spec(dur, { ...P.bp, vach: { o: "12 3.6667", r: nghieng, tx: dat }, ...Object.fromEntries(C.map((o) => [o.n, hat(o)])) }, { tron: true }),
    ve: veVien({ vach: (c) => net("vach", "M20.3333 3.6667H3.6667", c), nen: lopDang(P, (v) => (v.some((x) => x) ? nen(v) : "M20.6667 3.3333H3.3333V20.6667H20.6667Z"), "mang", 2), nhom: C.map((o) => [o.n, [o]]) }),
  };
};
export default {
  y: "Mành hạt treo: vạch trên là cây đòn treo năm chuỗi hạt, đòn nhổm nhẹ đầu phải rồi sập chúc hẳn xuống, chuỗi hạt vẫn rủ thẳng đứng nên bên phải tụt xuống, bên trái bị kéo lên, đuôi chuỗi đi trễ hơn, rồi đòn giật về thăng bằng, chao ngược một cái và yên",
  ...manh(920, { nghieng: "120S -3.6, 145L -3.6, 300F 15, 345L 15, 520G -4.6, 670S 1.6, 800S 0", dat: "120S -.5, 145L -.5, 300F 1.1, 345L 1.1, 520G -.6, 670S .2, 800S 0", tre: [9, 14] }),
};
