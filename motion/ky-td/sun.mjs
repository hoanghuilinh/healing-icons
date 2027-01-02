import { spec, ghi, doc } from "./_td.mjs";
import goc from "../ky/sun.mjs";
const DUR = 1080;
const so = (n) => +n.toFixed(3), TIA = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];
// Đường đi: nhô lên phải, lặn thẳng xuống góc dưới trái, rồi mọc theo cung tròn tâm (0; 1,94) bán kính 5,04 tới đỉnh, rồi hạ về.
const LAN = 340, DINH = 680, xuong = doc("tx", "110S -.13, 340S 1", DUR), cung = doc("tx", "340L 0, 680S 1", DUR), ha = doc("tx", "680L 1, 980S -.06, 1070S 0", DUR);
const cho = (t) => { if (t <= LAN) return [-4.4 * xuong(t), 4.4 * xuong(t)]; if (t <= DINH) { const a = (209.2 - 119.2 * cung(t)) * Math.PI / 180; return [5.041 * Math.cos(a), 1.941 - 5.041 * Math.sin(a)]; } return [0, -3.1 * ha(t)]; };
// Tia co thành chấm sát đĩa lúc lặn, bắn ra gần như cùng lúc khi tới đỉnh.
const tia = (x, y, i) => {
  const L = Math.hypot(x, y), t = 550 + 8 * i, di = (u) => `110S 0, 330S ${so(-1.2 * u)}, ${t}L ${so(-1.2 * u)}, ${t + 130}O ${so(1.1 * u)}, 1000S 0`;
  return { o: "12 12", d: `110S 0, 330S .97, ${t}L .97, ${t + 110}O 0`, ...(x ? { tx: di(x / L) } : {}), ...(y ? { ty: di(y / L) } : {}) };
};
export default {
  y: "Mặt trời nhô nhẹ rồi lặn sâu xuống góc dưới trái, tia nắng co thành chấm, rồi nó mọc lên theo vòng cung qua nóc khung, tới đỉnh thì tám tia bắn tung ra, rồi hạ về giữa",
  spec: spec(DUR, {
    root: { o: "12 12", tx: ghi((t) => cho(t)[0], DUR), ty: ghi((t) => cho(t)[1], DUR) },
    dia: { o: "12 12", s: "110S 1.02, 330S .88, 615S .9, 740O 1.07, 1000S 1" },
    ...Object.fromEntries(TIA.map(([x, y], i) => [`t${i}`, tia(x, y, i)])),
  }, { tron: true }),
  ve: goc.ve,
};
