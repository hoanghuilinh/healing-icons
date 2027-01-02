import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { oBo } from "./grid-empty-obj-bottom-left.mjs";
import { hinhMem } from "./grid-rect-circle.mjs";
// Chín phím abc / def / ghi, chỉ đổi cỡ quanh tâm phím và dạt ngang dọc. Bản Fill phím là lỗ, cách nhau 4.6667 thay vì 4.
const TEN = [..."abcdefghi"], tam = (i, b) => [12 + b * ((i % 3) - 1), 12 + b * (((i / 3) | 0) - 1)], so = (n) => +n.toFixed(4);
const phim = (b) => TEN.map((n, i) => { const [x, y] = tam(i, b); return `<path data-part="${b > 4 ? "f" : ""}${n}" d="${hinhMem([x - 1.3333, y - 1.3333, x + 1.3333, y + 1.3333, 0.5333])}"/>`; }).join("");
const nhom = (c, b, mau = "currentColor") => `<g data-lop="" ${c === 2 ? 'data-color="color-2" style="fill:var(--hi-c2,currentColor)"' : `fill="${mau}"`}>${phim(b)}</g>`;
const KHUNG = oBo([3.6667, 3.6667, 20.3333, 20.3333], 2.6667), DAC = oBo([2.6667, 2.6667, 21.3333, 21.3333], 3.6667);
export const VE = {
  outline: net("khung", KHUNG) + nhom(2, 4), "outline-duo": mang("khung", KHUNG, 2, 'opacity=".3"') + net("khung", KHUNG) + nhom(1, 4),
  fill: khoet(nhom(1, 4.6667, "#000"), mang("khung", DAC)), "fill-duo": mang("khung", DAC, 2, 'opacity=".4"') + nhom(1, 4),
};
/** phim: { a: { s, tx, ty }, ... }; root: kênh cả máy. Mốc đếm bằng khung 60 Hz. */
export const banPhim = (dur, moc, root) => {
  const K = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k === "o" ? m : k60(m)]));
  return spec(dur, { root: K(root), khung: { o: "12 12" }, ...Object.fromEntries(TEN.flatMap((n, i) => [["", 4], ["f", 4.6667]].map(([t, b]) => [t + n, { o: tam(i, b).map(so).join(" "), ...K(moc[n] ?? {}) }]))) });
};
/** Một phím trên đường vẽ: khung t ngón tay tới, lún còn .45 rồi bật to lên 1.17 và sáng mãi tới khung het. */
export const nhan = (t, het, cuoi) => `${t ? `${t}L 1, ` : ""}${t + 3}S .45, ${t + 7}S 1.24, ${t + 10}S 1.17, ${het}L 1.17, ${cuoi}`;
const HET = 34, mo1 = (t) => `${HET}L 1.17, ${HET + 4 + t}F .6, ${HET + 9 + t}S 1.2, ${HET + 16 + t}S 1`, mo0 = (i) => `${2 + i}L 1, ${9 + i}S .45, ${HET + i}L .45, ${HET + 7 + i}S 1.22, ${HET + 15 + i}S 1`;
export default {
  y: "Vẽ mẫu mở khoá: ngón tay vuốt theo hình chữ L từ góc trên trái xuống đáy rồi sang phải, lướt tới phím nào phím ấy lún tụt rồi bật to lên và sáng mãi, bốn phím ngoài đường vẽ thu nhỏ lại, vẽ xong máy giật đánh tách một cái, cả chín phím bung về",
  spec: banPhim(950, {
    ...Object.fromEntries([..."adghi"].map((n, i) => [n, { s: nhan(1 + i * 5, 33, mo1(i / 2 | 0)) }])), ...Object.fromEntries([..."ebfc"].map((n, i) => [n, { s: mo0(i) }])),
  }, { o: "12 12", r: "4S -4, 9S -3, 14S -5, 24S 5, 31L 5, 37F -7, 44S 3, 51S 0", ty: "4S -.4, 14S .9, 31L .9, 37S -.9, 44S .3, 51S 0", tx: "4S -.6, 14S -.8, 24S .8, 31L .8, 37S -.5, 45S 0" }),
  ve: VE,
};
