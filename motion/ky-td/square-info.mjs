import { spec, net, mang } from "../ky/_dung.mjs";
import { doc } from "./_td.mjs";
import { k60 } from "../ky/repeat-2.mjs";
import { gomNac } from "../ky/reuse.mjs";
import { gopHinh } from "../ky/square-dots.mjs";
import { nguoiI, veI } from "../ky/square-info.mjs";
// Hộp cao su: vách phải, vách trái phồng thành một cái bụng tròn liền từ góc trên, đỉnh ngang tầm mắt chữ i.
const so = (v) => `${+v.toFixed(2)}`, nua = (b, r, a, q) => {
  const X = (x) => so(12 + q * x), P = (...V) => V.map(([x, y]) => `${X(x)} ${so(12 + y)}`), k = 0.5523, l = b - r, h = b + a, f = Math.max(0, Math.min(1, a / 2)), ry = r + (b - 2.9 - r) * f, y = -b + ry;
  // Vai là một phần tư bầu dục từ nóc tới đỉnh bụng nên không gãy khúc; không phồng thì đúng bằng góc bo cũ.
  const D = [[l, -b], [l + k * (h - l), -b], [h, y - k * ry], [h, y], [h, y + 1], [h, -2.9], [h, -1.9], [h, 1.4], [b, l - 4], [b, l], [b, l + k * r], [l + k * r, b], [l, b]];
  return q > 0 ? P(...D) : P(...D.reverse());
};
const oPhong = (b, r, [phai, trai] = [0, 0]) => { const p = nua(b, r, phai, 1), t = nua(b, r, trai, -1), c = (m) => `C${m.slice(1).join(" ")}`; return `M${p[0]}${c(p)}L${t[0]}${c(t)}Z`; };
const DUR = 1050, F = ["11L 0, 18O 4.6, 21S 4.1, 24S 4.6, 28L 4.6, 33F -.8, 38S .3, 43S 0", "30L 0, 36S 2.6, 42S -.5, 49S 0"].map((m) => doc("tx", k60(m), DUR));
const Z = gomNac(DUR, (t) => F.map((f) => f(t)), [0, 0], (p, q) => Math.max(...p.map((x, i) => Math.abs(x - q[i]))), "v", 0.3, 0.1);
const hop = (f, c, b, r) => gopHinh(f, c, [["vy", oPhong(b, r)], ...Z.nac.map((v, i) => [`v${i}`, oPhong(b, r, v), 1])]);
export default {
  y: "Ló mặt qua vách cao su: chữ i ngả người lùi lấy đà rồi húc đầu vào vách phải, vách phồng ra thành cái bướu cho nó ló mặt hẳn ra ngoài ngó nghiêng, rồi vách bật phắt lại búng nó văng đập lưng vào vách trái, loạng choạng đứng về giữa",
  spec: spec(DUR, {
    root: { o: "12 21.3333", r: k60("9S -5, 18S 5, 28L 5, 36S -7, 44S 2, 52S 0"), tx: k60("9S -.6, 18S .5, 28L .5, 36S -2.2, 46S .3, 54S 0") }, ...Z.parts,
    ...nguoiI({
      nguoi: { tx: "9S -2, 18S 4.6, 28L 4.6, 36S -2.6, 47S .4, 55S 0", r: "9S -14, 18S 23, 21S 19, 25S 23, 28L 23, 36S -14, 41L -12, 49S 4, 57S 0" },
      vai: { ty: "9S .9, 18S -.3, 28L -.3, 36S .6, 46S 0" }, mat: { ty: "9S 1.2, 18S -.8, 28L -.8, 36S .6, 46S 0" },
    }),
  }, { tron: true }),
  ve: veI(hop(net, 1, 8.3333, 2.6667), hop(mang, 2, 8.3333, 2.6667), (c) => hop(mang, c, 9.3333, 3.6667)),
};
