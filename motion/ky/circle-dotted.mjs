import { spec, mang, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { kenh } from "./circle-dots.mjs";
// Mười sáu hạt theo chiều kim đồng hồ, hạt 0 mắc trên đinh (12; 2,3333).
const R = 9.6667, so = (v) => +v.toFixed(3), A = Array.from({ length: 16 }, (_, i) => (i * Math.PI) / 8);
export const HAT = A.map((a) => [12 + R * Math.sin(a), 12 - R * Math.cos(a)]);
/** Dáng bầu dục: tâm dời (x, y), bán kính rx ry; le: hạt chẵn ra, hạt lẻ vào. */
export const bau = (rx, ry, x = 0, y = 0, le = 0) => A.map((a, i) => { const l = i % 2 ? -le : le; return [12 + x + (rx + l) * Math.sin(a), 12 + y - (ry + l) * Math.cos(a)]; });
/** Dáng giọt: đỉnh ở đinh, bụng tròn bán kính r, tâm bụng dưới đinh D; tre: hạt càng thấp càng dạt ngang. Các hạt cách đều dọc dây. */
export const giot = (r, D, tre = 0, dinh = 2.3333) => {
  const g = Math.acos(r / D), c = Math.sqrt(D * D - r * r), cung = 2 * (Math.PI - g) * r, L = 2 * c + cung;
  return A.map((_, i) => {
    const s = (i * L) / 16, nua = s > L / 2 ? L - s : s, dau = s > L / 2 ? -1 : 1;
    const [x, y] = nua < c ? [Math.sin(g) * r * (nua / c), (D - r * Math.cos(g)) * (nua / c)] : ((b) => [r * Math.sin(b), D - r * Math.cos(b)])(g + (nua - c) / r);
    return [12 + dau * x + tre * (y / 20) ** 2, dinh + y];
  });
};
/** dang: [[khung, đường cong, 16 điểm]...]; nen: [x, y, sx, sy] của đĩa nhạt, nem: nêm nhạt từ đinh xuống bụng giọt (chỉ Outline Duo). */
export const chuoi = (dur, { dang, nen, nem, root }) => spec(dur, {
  root: { o: "12 2.3333", ...kenh(root) },
  nen: { o: "12 12", ...Object.fromEntries(["tx", "ty", "sx", "sy"].map((k, j) => [k, k60(nen.map(([f, c, ...v]) => `${f}${c} ${v[j]}`).join(", "))])) },
  nem: { o: "12 2.3333", ...kenh(nem) },
  ...Object.fromEntries(HAT.map(([x, y], i) => [`h${i}`, { o: `${so(x)} ${so(y)}`, ...Object.fromEntries(["tx", "ty"].map((k, j) => [k, k60(dang(i).map(([f, c, P]) => `${f}${c} ${so(P[i][j] - HAT[i][j]) + 0}`).join(", "))])) }])),
});
const DIA = "M12 21.6667C17.3388 21.6667 21.6667 17.3388 21.6667 12C21.6667 6.6613 17.3388 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 17.3388 6.6613 21.6667 12 21.6667Z";
const hat = (i, c) => mang(`h${i}`, `M${so(HAT[i][0] - 1)} ${so(HAT[i][1])}a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z`, c), ve = (c, loc = () => true) => A.map((_, i) => (loc(i) ? hat(i, c(i)) : "")).join("");
// Nêm trên của giọt nằm lọt trong đĩa lúc nghỉ; hạt 1, 15 giữ hai bên.
const NEM = "M12 2.3333L18.06 10.35L5.94 10.35Z", hai = (i) => (i >= 1 && i <= 8 ? 2 : 1), mo4 = (i) => i >= 2 && i <= 9;
export const VE = {
  outline: ve(hai), "outline-duo": mo(0.3, mang("nen", DIA, 2), mang("nem", NEM, 2)) + ve(() => 1), fill: ve(hai),
  "fill-duo": mo(0.4, ve(() => 2, mo4)) + ve(() => 1, (i) => !mo4(i)),
};
const G = giot(7.6, 12.6, 0), TR = giot(7.6, 12.6, -0.7), PH = giot(7.6, 12.6, 0.7), N = [0, 2.93, 0.786, 0.786];
export default {
  y: "Chuỗi hạt treo trên đinh: vòng hạt nở nhẹ rồi buông trĩu xuống thành hình giọt, đung đưa sang trái rồi sang phải quanh cái đinh, rồi bị giật tung lên bè ngang ra và tròn lại",
  spec: chuoi(1000, {
    dang: () => [[6, "S", bau(R + 0.3, R - 0.5, 0, 0.5)], [7, "L", bau(R + 0.3, R - 0.5, 0, 0.5)], [16, "S", giot(7.4, 13)], [20, "S", TR], [30, "S", PH], [36, "S", G], [45, "S", bau(R + 0.3, R - 1.3, 0, -0.1)], [53, "S", bau(R - 0.15, R + 0.3, 0, 0.3)], [60, "S", HAT]],
    nen: [[6, "S", 0, 0.5, 1, 0.94], [7, "L", 0, 0.5, 1, 0.94], [16, "S", 0, 3.33, 0.765, 0.765], [20, "S", -0.25, 2.93, 0.786, 0.786], [30, "S", 0.25, 2.93, 0.786, 0.786], [36, "S", ...N], [45, "S", 0, -0.1, 1, 0.86], [53, "S", 0, 0.3, 0.98, 1.02], [60, "S", 0, 0, 1, 1]],
    nem: { tx: "16L 0, 20S -.08, 30S .08, 36S 0" },
    root: { r: "8L 0, 20S 13, 30S -13, 39S 2, 47S 0" },
  }),
  ve: VE,
};
