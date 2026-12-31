import { spec, track, net, mang, mo, den } from "./_dung.mjs";
import { tai } from "./file.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
import { khungDu } from "./message-forward.mjs";
import { thanNe, veThanNe } from "./message.mjs";
// Lá cờ chia bốn khúc rộng 1,5, độ dốc tăng dần từ cán ra mép. Hai khúc đầu mút trượt nghiêng theo chiều đứng nên mép trong dính cán, mép ngoài thẳng đứng không lấn khung;
// bốn đoạn mép giữa thì xoay, đầu tròn che chỗ nối, nên vải cong trơn, không nổi cục.
const CAN = "M17 21.6667V13.6667", V1 = "M18.5 13H17.6667C17.2987 13 17 13.2987 17 13.6667V16.3333C17 16.7013 17.2987 17 17.6667 17H18.5", V4 = "M21.5 13H22.3333C22.7013 13 23 13.2987 23 13.6667V16.3333C23 16.7013 22.7013 17 22.3333 17H21.5";
const MEP = [["e1", 18.5, 13], ["f1", 18.5, 17], ["e2", 20, 13], ["f2", 20, 17]], RUOT = [["v1", "M19.4 13H17V17H19.4Z"], ["m2", "M18.4 13H20.9V17H18.4Z"], ["m3", "M19.9 13H22.4V17H19.9Z"], ["v4", "M21.4 13H22.4V17H21.4Z"]];
const DO = Math.PI / 180;
// Mảng `goc`: khoảng hở vuông bo góc đi theo cán, nên vải tuột xuống hay phất lên góc thân vẫn lành, không mọc gai.
/** co: cả lá cờ lẫn cán quanh chân cán; keo: vải trượt dọc cán; a, b: độ dốc (độ) của khúc trong cùng và khúc ngoài cùng. */
export const keoCo = (dur, { co, keo, a, b, than, hep = [1.6, 5] }) => {
  const [K, A, B] = [keo, a, b].map((m) => track("ty", m, dur)), C = { o: "17 21.6667", ...co }, M = theoXien(dur, C);
  const doc = (i, t) => tai(A, t) + ((tai(B, t) - tai(A, t)) * i) / 3, cao = (x, t) => { let y = tai(K, t); for (let i = 0; i < 4; i++) y += Math.min(1.5, Math.max(0, x - 17 - 1.5 * i)) * Math.tan(doc(i, t) * DO); return y; };
  const nua = (i) => { const x = 17 + 1.5 * i; return khungDu(dur, `${x} 15`, "co", (t) => { const g = doc(i, t), c = Math.cos(g * DO); return { ty: cao(x, t), r: g, k: g, sx: 1 / c, sy: c }; }); };
  const mep = Object.fromEntries(MEP.map(([n, x, y]) => [n, khungDu(dur, `${x} ${y}`, "co", (t) => { const g = doc((x - 17) / 1.5, t); return { ty: cao(x, t), r: g, sx: 1 / Math.cos(g * DO) }; })]));
  const vat = (t) => [[17, 21.6667], [17, 13.6667], ...[17, 18.5, 20, 21.5, 23].map((x) => [x, 13 + cao(x, t)]), ...[23, 21.5, 20, 18.5, 17].map((x) => [x, 17 + cao(x, t)])].map(M(t));
  return { co: C, can: { o: "17 21.6667", up: "co", tx: "0L 0" }, v1: nua(0), m2: nua(1), m3: nua(2), v4: nua(3), ...mep, ...thanNe(dur, { than: { o: "7.6667 21.6667", ...than }, vat, tren: [21.6667, 9], duoi: [12.6667, 17.6667], hep, khe: 1.4 }), mau: { o: "12.6667 17.6667", up: "than", s: `90G .02, ${dur - 90}L .02, ${dur}G 1` }, goc: { o: "20 14", up: "co", tx: `250L 0, 400G -.35, ${dur - 340}L -.35, ${dur - 140}G 0`, ty: `250L 0, 400G -.7, ${dur - 340}L -.7, ${dur - 140}G 0` } };
};
const phang = (s) => s.replace('linecap="round"', 'linecap="butt"');
const vai = (c) => RUOT.map(([p, d]) => mang(p, d, c)).join(""), vien = (c) => net("can", CAN, c) + phang(net("v1", V1, c)) + phang(net("v4", V4, c)) + MEP.map(([p, x, y]) => net(p, `M${x} ${y}H${x + 1.5}`, c)).join("");
const lo = [["can", CAN], ["v1", V1], ["v4", V4], ["m2", "M18.5 13H20V17H18.5Z"], ["m3", "M20 13H21.5V17H20Z"]].map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join("") + den("goc", "M14.1 48V13.6667C14.1 11.697 15.697 10.1 17.6667 10.1H48V48Z");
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
    keo: "165S 2, 185L 2, 360S 0",
    a: "165S 4, 185L 4, 325G 11, 460G -13, 610G 8, 750G -4, 880G 0",
    b: "165S 9, 185L 9, 350G 21, 495G -23, 650G 15, 790G -7, 910G 0",
    than: { r: "250L 0, 420O -5, 470L -5, 640G 2.4, 810G 0", tx: "250L 0, 420O .4, 470L .4, 640G -.2, 810G 0" },
  }), { tron: true }),
  ve,
};
