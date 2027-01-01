import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
import { somHon } from "./share-left-3.mjs";
// ===== Mái chèo: thân là một cung nối một đoạn thẳng, vẽ sẵn theo nấc nên nét luôn dày 2; đầu mũi dính ở ngọn và chạy liên tục. Khay là thuyền. =====
const so = (n) => +n.toFixed(1), RAD = Math.PI / 180, CUNG = (5.6667 * Math.PI) / 2, THANG = 5.6667, GOC = [15, 13.6667], NGON = [3.6667, 8];
/** [x, y, nga, cuon, ru]: tay cầm dời x y, cả cán ngả nga độ (dương là ngả sang phải), phần cong cuộn cuon độ (90 lúc nghỉ), đoạn ngọn oằn thêm ru độ (dương là rủ xuống). */
const cheo = ([x, y, nga, cuon, ru]) => {
  let p = [GOC[0] + x, GOC[1] + y], h = nga * RAD; const D = [p], R = [];
  for (const [l, g] of [[CUNG, cuon * RAD], [THANG, ru * RAD]]) {
    const k = h - g, c = Math.abs(g) < 1e-4 ? l : (2 * l * Math.sin(g / 2)) / g, m = (h + k) / 2;
    p = [p[0] + c * Math.sin(m), p[1] - c * Math.cos(m)]; h = k; D.push(p); R.push([Math.abs(g) < 0.02 ? 0 : l / Math.abs(g), g]);
  }
  return { D, R, ngon: p, g: -(h / RAD) };
};
const P = (p) => p.map(so).join(" "), duong = (k) => { const { D, R } = cheo(k); return `M${P(D[0])}` + R.map(([r, g], i) => (r ? `A${so(r)} ${so(r)} 0 0 ${g > 0 ? 0 : 1} ${P(D[i + 1])}` : `L${P(D[i + 1])}`)).join(""); };
const KENH = ["x", "y", "nga", "cuon", "ru"], NGHI = [0, 0, 0, 90, 0], xa = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** Mốc viết lệch so với lúc nghỉ. gat: đầu mũi gật thêm (độ); thuyen: kênh của khay, xoay quanh giữa đáy. */
export const quatCheo = (dur, { cheo: C, gat = "1L 0", thuyen }, sai = 0.3, yen = 0.1) => {
  const f = KENH.map((k, i) => { const g = C[k] ? doc("tx", C[k], dur) : () => 0; return (t) => NGHI[i] + g(t); }), at = (t) => f.map((g) => g(t)), G = doc("tx", gat, dur), nut = nutCua(...Object.values(C), gat);
  const Z = gomNac(dur, at, NGHI, (p, q) => { const a = cheo(p).D, b = cheo(q).D; return Math.max(...a.map((v, i) => xa(v, b[i]))); }, "n", sai, yen), nho = new Map(), D = (t) => { if (!nho.has(t)) nho.set(t, cheo(at(t))); return nho.get(t); };
  return { nac: Z.nac, spec: spec(dur, {
    khay: gon({ o: "12 21", ...thuyen }), ...somHon(Z.parts, dur),
    dau: gon({ o: NGON.join(" "), tx: gonMoc((t) => D(t).ngon[0] - NGON[0], dur, 0.04, nut, 0, 2), ty: gonMoc((t) => D(t).ngon[1] - NGON[1], dur, 0.04, nut, 0, 2), r: gonMoc((t) => 90 - D(t).g + G(t), dur, 0.5, nut, 0, 1) }),
  }, { tron: true }) };
};
const KHAY = "M20.3333 14.3333v3.3333c0 1.4733-1.1933 2.6667-2.6667 2.6667H3.6667", MUI = "M8 3.6667 3.6667 8 8 12.3333", THAN = "M4 8H9.3333c3.1293 0 5.6667 2.5373 5.6667 5.6667";
export const veCheo = (nac) => {
  const ten = (c) => net("ny", THAN, c) + netNac(nac, "n", duong, c) + net("dau", MUI, c);
  return { outline: net("khay", KHAY) + ten(2), "outline-duo": net("khay", KHAY) + ten(1), fill: net("khay", KHAY) + ten(2), "fill-duo": mo(0.4, net("khay", KHAY, 2)) + ten(1) };
};
// ===== share-left-4 =====
const DUR = 1000, B = quatCheo(DUR, {
  cheo: {
    x: "133.333S 1, 266.667S -.4, 400S 1.6, 550S -1.3, 600L -1.3, 766.667S .2, 900S 0", y: "133.333S -1, 250S 1, 383.333S -1.4, 533.333S 1.1, 600L 1.1, 750S 0",
    nga: "133.333S 9, 266.667S -7, 400S 15, 550S -14, 600L -14, 766.667S 3, 916.667S 0", cuon: "133.333S 0, 266.667S -2, 400S 2, 550S -6, 600L -6, 766.667S -3, 916.667S 0", ru: "133.333S -4, 266.667S 10, 400S -6, 550S 14, 600L 12, 766.667S -4, 916.667S 0",
  },
  thuyen: { tx: "133.333S -.6, 283.333S .6, 400S .3, 566.667S 1.7, 750S .6, 900S 0", r: "133.333S -3, 283.333S 4, 400S -4, 566.667S 7, 716.667S -4, 850S 1.5, 950S 0", ty: "133.333S .4, 283.333S -.4, 400S .5, 566.667S -.8, 716.667S .4, 850S 0" },
});
export default {
  y: "Chèo thuyền: mũi tên là mái chèo nhấc lên rồi khoả xuống nước sang trái hai nhát, nhát sau dài hơn, mỗi nhát chiếc khay như con thuyền vọt ngược sang phải, mũi thuyền ngóc lên rồi bập bềnh lắc về yên",
  spec: B.spec, ve: veCheo(B.nac),
};
