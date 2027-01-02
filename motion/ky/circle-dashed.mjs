import { spec, net, mang, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
// Tám vạch theo chiều kim đồng hồ, bắt đầu từ vạch ngay sau 12 giờ. Mỗi vạch xoay quanh trung điểm của chính nó (góc 22,5 + 45i độ).
const NET = ["M13.868 2.5147c1.2667.2467 2.4453.7427 3.4827 1.4333", "M20.04 6.632c.7053 1.0533 1.208 2.252 1.4547 3.5427", "M20.04 17.368c.7053-1.0533 1.208-2.252 1.4547-3.5427", "M13.868 21.4853c1.2667-.2467 2.4453-.7427 3.4827-1.4333", "M6.6493 20.052c1.0373.6907 2.216 1.1867 3.4827 1.4333", "M2.5053 13.8253c.2467 1.2907.7493 2.4893 1.4547 3.5427", "M2.5053 10.1747c.2467-1.2907.7493-2.4893 1.4547-3.5427", "M6.6493 3.948c1.0373-.6907 2.216-1.1867 3.4827-1.4333"];
const DIA = "M12 21.6667C17.3388 21.6667 21.6667 17.3388 21.6667 12C21.6667 6.6613 17.3388 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 17.3388 6.6613 21.6667 12 21.6667Z";
const so = (v) => +v.toFixed(4), G = (i) => ((-67.5 + 45 * i) * Math.PI) / 180;
/** goc(i), xa(i): dãy mốc (số khung) của góc xoay tại chỗ và quãng đi ra theo bán kính của vạch thứ i. */
export const chop = (dur, { goc, xa, root, nen }) => {
  const nhan = (m, k) => k60(m).replace(/ (-?[\d.]+)(?=,|$)/g, (_, x) => ` ${so(x * k)}`);
  return spec(dur, { root: { o: "12 12", ...Object.fromEntries(Object.entries(root).map(([k, m]) => [k, k60(m)])) }, nen: { o: "12 12", s: k60(nen) }, ...Object.fromEntries(NET.map((_, i) => {
    const c = Math.cos(G(i)), s = Math.sin(G(i));
    return [`c${i}`, { o: `${so(12 + 9.6 * c)} ${so(12 + 9.6 * s)}`, r: k60(goc(i)), tx: nhan(xa(i), c), ty: nhan(xa(i), s) }];
  })) });
};
const ve = (m) => NET.map((d, i) => net(`c${i}`, d, m(i))).join(""), le = (i) => 2 - (i % 2);
export const VE = {
  outline: ve(le), "outline-duo": mang("nen", DIA, 2, 'opacity=".3"') + ve(() => 1), fill: ve(le),
  "fill-duo": mo(0.4, ...NET.map((d, i) => (i % 2 ? "" : net(`c${i}`, d, 2)))) + NET.map((d, i) => (i % 2 ? net(`c${i}`, d) : "")).join(""),
};
export default {
  y: "Cửa chớp: tám vạch quanh vòng hé ngược một chút rồi lần lượt xoay đứng dậy theo chiều kim đồng hồ thành tám tia mặt trời, toả sáng một nhịp, rồi cả tám sập xuống cùng lúc đánh phập, vòng khép lại nhún một cái",
  spec: chop(1000, {
    goc: (i) => `${3 + i}S -9, ${13 + i * 1.5}S 94, ${18 + i * 1.5}S 90, 32L 90, 42S -7, 49S 3, 56S 0`,
    xa: (i) => `${13 + i * 1.5}S -.6, 28S 0, 32S 0, 42S -.9, 48S .25, 56S 0`,
    root: { r: "4L 0, 32S 4, 42S -5, 50S 2, 58S 0" }, nen: "3L 1, 24S .58, 29S .62, 32L .62, 42S .9, 48S 1.01, 56S 1",
  }),
  ve: VE,
};
