import { spec } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { veLai, hoLai, quayLai } from "./file-refresh.mjs";
import { veGhim } from "./pin-clock.mjs";
import { TRAI, haiNet, lienNet, theo } from "./pin-pen.mjs";
/** Hai nét ghim né khoảng hở quanh mũi tên vòng. */
export const lienLai = (dur, than, lai) => {
  const M = theo(dur, lai), y = 18.6667;
  return lienNet(dur, { than, hinh: (t) => { const m = M(t); return [{ d: [m([18, y])], r: 6.6667 * m.s }, { d: [[18.3333, y - 1], [21.6667, y - 1], [21.6667, y - 4.3333]].map(m), r: 3 * m.s }]; }, phai: [18.9547, 11.0872], chan: [10.9341, 21.6409] });
};
const DUR = 900, T = 545;
/** Ghim đảo quanh mũi nhọn như con quay sắp đổ: ngả sang phải trước (lúc mũi tên còn ở phía xa), rướn lên rồi ngả sang trái đúng lúc mũi tên quét qua cạnh ghim.
 * A, B: lúc bắt đầu và lúc đi hết vòng; phai, trai: ngả bao nhiêu độ; ruon: rướn cao thêm mấy phần; vong: lỗ tròn văng quanh bao xa, đi trễ hơn thân; tat: quãng lắc nốt một cái nhỏ; hich: [lúc, bao nhiêu] lỗ tròn nép vào trong khi mũi tên nảy to lúc khớp lại. */
export const daoGhim = (dur, { A, B, trai, phai, ruon, vong, tat = 170, hich = [T + 60, 0.55] }) => {
  const day = (t) => (Math.abs(t - hich[0]) < 140 ? hich[1] * Math.cos((Math.PI * (t - hich[0])) / 280) ** 2 : 0);
  const goc = (t) => { const u = Math.min(1, Math.max(0, (t - A) / (B - A))); return 2 * Math.PI * (0.5 * u + 0.5 * u * u * (3 - 2 * u)); };
  const du = (t) => (t > B && t < B + tat ? Math.sin((Math.PI * (t - B)) / tat) ** 2 : 0);
  return {
    than: khung(dur, "11 22.6667", undefined, (t) => { const g = goc(t), s = Math.sin(g); return { r: (s > 0 ? phai : trai) * s + trai * 0.1 * du(t), sy: 1 + (ruon * (1 - Math.cos(g))) / 2 }; }),
    vong: khung(dur, "11 10.3333", "than", (t) => { const g = goc(t - 45), s = Math.sin(g); return { tx: -vong * (s > 0 ? s : s * 0.15) - vong * 0.12 * du(t - 30) - day(t), ty: -vong * 0.45 * (1 - Math.cos(g)) - day(t) }; }),
  };
};
const Y = { outline: 18.6667, "outline-duo": 18.6667, fill: 19.3333, "fill-duo": 18 }, TEN = { outline: "lai", "outline-duo": "lai", fill: "laiT", "fill-duo": "laiD" };
const DAO = daoGhim(DUR, { A: 130, B: 625, trai: 4.8, phai: 7.5, ruon: 0.03, vong: 0.9 }), LAI = quayLai(DUR, 18, Y.outline, T);
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, cuốn cây ghim đảo một vòng quanh mũi nhọn như con quay sắp đổ, mũi tên khớp lại thì ghim đứng thẳng",
  spec: spec(DUR, {
    ...DAO, ...lienLai(DUR, DAO.than, LAI), lai: LAI, laiT: quayLai(DUR, 18, Y.fill, T), laiD: quayLai(DUR, 18, Y["fill-duo"], T),
  }, { tron: true }),
  ve: veGhim({
    vien: Array(2).fill("M11 2.3333" + TRAI), ho: hoLai(18, 18.6667), hoT: hoLai(18, Y.fill, "laiT"), hoD: hoLai(18, Y["fill-duo"], "laiD"),
  }, (c, s) => (s === "outline" ? haiNet("M11 2.3333C15.4183 2.3333 19 5.9173 19 10.3333C19 10.5885 18.9752 10.8372 18.9547 11.0872", "M3 10.3333C3 16.2771 8.7735 20.9063 10.9341 21.6409")
    : s === "outline-duo" ? haiNet("M11 2.3333C15.4183 2.3333 19.3537 6.0271 18.9683 11.0578", "M3 10.3333C3 16.3333 8.8889 21 11 21.6667") : "") + veLai(18, Y[s], c).replaceAll('"lai"', `"${TEN[s]}"`)),
};
