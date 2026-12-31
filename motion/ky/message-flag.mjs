import { spec, track, net, mang, mo, den } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
import { thanNe, veThanNe } from "./message.mjs";
// Lá cờ chia hai nửa gặp nhau ở x = 20, mỗi nửa chỉ trượt nghiêng theo chiều đứng nên vải uốn được mà mép trong dính cán, mép ngoài không lấn khung, nét vẫn đều.
const CAN = "M17 21.6667V13.6667", V1 = "M20 13H17.6667C17.2987 13 17 13.2987 17 13.6667V16.3333C17 16.7013 17.2987 17 17.6667 17H20", V2 = "M20 13H22.3333C22.7013 13 23 13.2987 23 13.6667V16.3333C23 16.7013 22.7013 17 22.3333 17H20";
const DO = Math.PI / 180, RIA = [[[17, 15], [17, 13], [18.5, 13], [20, 13], [18.5, 17], [20, 17]], [[20, 13], [21.5, 13], [23, 13], [23, 17], [21.5, 17]]];
// Mảng `goc`: khoảng hở vuông bo góc đi theo cán, nên vải tuột xuống hay phất lên góc thân vẫn lành, không mọc gai.
/** co: cả lá cờ lẫn cán quanh chân cán; keo: vải trượt dọc cán; a, b: độ dốc (độ) của nửa trong và nửa ngoài. */
export const keoCo = (dur, { co, keo, a, b, than, hep = [1.6, 5] }) => {
  const [K, A, B] = [keo, a, b].map((m) => track("ty", m, dur)), C = { o: "17 21.6667", ...co }, M = theoXien(dur, C), tan = (T, t) => Math.tan(tai(T, t) * DO);
  const nua = (x, T, dy) => khung(dur, `${x} 15`, "co", (t) => { const g = tai(T, t), c = Math.cos(g * DO); return { ty: dy(t), r: g, k: g, sx: 1 / c, sy: c }; });
  const y2 = (t) => tai(K, t) + 3 * tan(A, t);
  const vat = (t) => [[17, 21.6667], [17, 13.6667], ...RIA[0].map(([x, y]) => [x, y + tai(K, t) + (x - 17) * tan(A, t)]), ...RIA[1].map(([x, y]) => [x, y + y2(t) + (x - 20) * tan(B, t)])].map(M(t));
  return { co: C, can: { o: "17 21.6667", up: "co", tx: "0L 0" }, v1: nua(17, A, (t) => tai(K, t)), v2: nua(20, B, y2), ...thanNe(dur, { than: { o: "7.6667 21.6667", ...than }, vat, tren: [21.6667, 9], duoi: [12.6667, 17.6667], hep, khe: 1.4 }), mau: { o: "12.6667 17.6667", up: "than", s: `90G .02, ${dur - 90}L .02, ${dur}G 1` }, goc: { o: "20 14", up: "co", tx: `250L 0, 400G -.35, ${dur - 340}L -.35, ${dur - 140}G 0`, ty: `250L 0, 400G -.7, ${dur - 340}L -.7, ${dur - 140}G 0` } };
};
const vai = (c) => mang("v1", V1.replace("M20", "M21").replace(/H20$/, "H21Z"), c) + mang("v2", V2 + "Z", c), vien = (c) => net("can", CAN, c) + net("v1", V1, c) + net("v2", V2, c);
const lo = [["can", CAN], ["v1", V1], ["v2", V2]].map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join("") + den("goc", "M14.1 48V13.6667C14.1 11.697 15.697 10.1 17.6667 10.1H48V48Z");
const DUR = 960;
const ve = veThanNe({
  khungNet: "M21.6667 9V5.6667C21.6667 4.1947 20.4733 3 19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L12.6667 17.6667",
  nen: "M19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L12.6667 17.6667H14V13.6667C14 11.6416 15.6416 10 17.6667 10H21.6667V5.6667C21.6667 4.1947 20.4733 3 19 3Z",
  ho: lo, phu: (c) => (c === 1 ? mo(0.3, vai(2)) : "") + vien(c), phut: (c) => vai(c) + vien(c),
});
ve["outline-duo"] = ve["outline-duo"].replace('L12.6667 17.6667" />', 'L13.0093 17.4708" />') + net("mau", "M12.6667 17.6667L13.0093 17.4708"); // Outline Duo: đuôi nét gốc dài hơn .4, thu dần vào nét chung
export default {
  y: "Vải tuột xuống lưng chừng cán, rồi được kéo vụt lên đỉnh làm cả cán nhấc theo, mép ngoài phất lên phất xuống nhỏ dần, bong bóng bị giật nghiêng rồi đứng yên",
  spec: spec(DUR, keoCo(DUR, {
    co: { tx: "2L -.2, 957L -.2, 959L 0", ty: "300L 0, 420O -1.1, 470L -1.1, 600G .1, 720G 0" },
    keo: "180S 3, 225L 3, 390S 0",
    a: "180S 5, 225L 5, 340G 12, 460G -13, 610G 8, 750G -4, 880G 0",
    b: "180S 9, 225L 9, 370G 22, 500G -24, 650G 16, 790G -7, 910G 0",
    than: { r: "250L 0, 420O -5, 470L -5, 640G 2.4, 810G 0", tx: "250L 0, 420O .4, 470L .4, 640G -.2, 810G 0" },
  }), { tron: true }),
  ve,
};
