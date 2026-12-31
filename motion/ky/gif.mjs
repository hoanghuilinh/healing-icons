import { spec, net, mang, mo } from "./_dung.mjs";
/** Dãy dáng chiếu từng khung như ảnh GIF: mỗi dáng đứng yên trọn một nhịp rồi nhảy phắt sang dáng sau trong 1 ms. tu: lúc hiện dáng đầu; nhip: một khung dài mấy ms; dang: danh sách { ty, tx, r, sx, sy }, dáng cuối luôn là dáng nghỉ. */
export const chieu = (tu, nhip, dang) => {
  const nghi = { tx: 0, ty: 0, r: 0, sx: 1, sy: 1 }, D = [nghi, ...dang, nghi], K = Object.keys(nghi).filter((k) => dang.some((d) => k in d));
  return Object.fromEntries(K.map((k) => [k, D.slice(1).map((d, i) => { const t = tu + i * nhip, a = D[i][k] ?? nghi[k], b = d[k] ?? nghi[k]; return `${t}L ${a}, ${t + 1}L ${b}`; }).join(", ")]));
};
const G = "M6 12.3333H9.6667C9.5347 15.308 8.02 17.6667 5.3333 17.6667 2.6867 17.6667 1 15.1293 1 12 1 8.8707 2.6867 6.3333 5.3333 6.3333 7.048 6.3333 8.36 7.3987 9.0707 9", I = "M13 6.3333V17.6667", F = "M17 17.6667V6.3333H22.988", F2 = "M17 11.6667H22.3333";
const chu = (c) => net("g", G) + net("i", I, c) + net("f", F) + net("f", F2);
/** Dáng nghiêng quanh giữa chữ (gốc co giãn vẫn ở chân chữ), để hai đầu chữ lệch đều hai bên và không chạm chữ bên cạnh; vao: dịch thêm ngang cho khỏi chạm mép khung. */
export const nga = (ty, r, sy = 1, vao = 0) => { const a = (r * Math.PI) / 180, h = 6.6667 * sy; return { ty: +(ty - h * (1 - Math.cos(a))).toFixed(3), tx: +(vao - h * Math.sin(a)).toFixed(3), r, sy }; };
const NHIP = 80, nhay = (i, [a, b, c], v = 0) => chieu(54 + i * 2 * NHIP, NHIP, [{ sy: 0.8 }, nga(-3, a, 1.12, v), nga(-4.75, b, 1, v), nga(-2.2, c, 1, v), { sy: 0.88 }]);
export default {
  y: "Ba chữ G, I, F nhảy lần lượt từng nấc như ảnh GIF đang chiếu: mỗi chữ khựng ở từng khung, bẹp, bật, lơ lửng, rơi, chạm đất, hình sau thay phắt hình trước chứ không trượt",
  spec: spec(860, { g: { o: "5.3333 18.6667", ...nhay(0, [5, -5, 3], 0.15) }, i: { o: "13 18.6667", ...nhay(1, [4, -5, -3]) }, f: { o: "19 18.6667", ...nhay(2, [-4, 0, -3]) } }, { tron: true }),
  ve: {
    outline: chu(2), "outline-duo": chu(1), fill: chu(2),
    "fill-duo": net("g", G) + mo(0.4, mang("i", "M13 5.3333C13.5523 5.3333 14 5.7811 14 6.3333V17.6667C14 18.2189 13.5523 18.6667 13 18.6667 12.4477 18.6667 12 18.2189 12 17.6667V6.3333C12 5.7811 12.4477 5.3333 13 5.3333Z", 2)) + net("f", F) + net("f", F2),
  },
};
