import { spec, net, mang, khoet, den } from "./_dung.mjs";
const DIA = "M12 1.3333C6.1185 1.3333 1.3333 6.1185 1.3333 12S6.1185 22.6667 12 22.6667S22.6667 17.8815 22.6667 12S17.8815 1.3333 12 1.3333Z", VONG = "M21.6667 12A9.6667 9.6667 0 1 1 2.3333 12A9.6667 9.6667 0 1 1 21.6667 12Z";
const R = 10.6667, C = Math.SQRT1_2, n4 = (v) => +v.toFixed(4);
/** Một nan bề rộng 2 từ tâm ra mép đĩa theo hướng (ux, uy), đầu ngoài cong theo mép đĩa; r lớn hơn đĩa khi dùng để khoét. */
const nan = (ux, uy, r = R) => { const h = Math.sqrt(r * r - 1), p = (a, b) => `${n4(12 + a * ux - b * uy)} ${n4(12 + a * uy + b * ux)}`; return `M${p(0, -1)}L${p(h, -1)}A${r} ${r} 0 0 1 ${p(h, 1)}L${p(0, 1)}A1 1 0 0 1 ${p(0, -1)}Z`; };
const COT = (r) => nan(0, 1, r) + nan(0, -1, r);
const ba = (f, r) => f("vong", COT(r)) + f("trai", nan(-C, C, r)) + f("phai", nan(C, C, r));
const NAN = [["vong", "M12 2.3333V21.6667"], ["trai", "M12 12L5.1649 18.8351"], ["phai", "M12 12L18.8351 18.8351"]], netNan = (c) => NAN.map(([n, d]) => net(n, d, c)).join("");
/** Hai nan chéo vỗ như đôi cánh quanh tâm: canh là góc giơ lên so với lúc nghỉ, hai bên đối xứng; vong: cả huy hiệu. */
export const voCanh = (dur, { canh, vong }) => {
  const doi = canh.replace(/ (-?)([\d.]+)(?=,|$)/g, (_, a, b) => ` ${a || +b === 0 ? "" : "-"}${b}`);
  return spec(dur, { vong: { o: "12 12", ...vong }, trai: { o: "12 12", up: "vong", r: canh }, phai: { o: "12 12", up: "vong", r: doi } });
};
export default {
  y: "Hai nan chéo khép sát vào cột, giơ bổng lên như chim bồ câu dang cánh rồi quạt mạnh xuống, cả vòng nhấc lên theo nhịp vỗ, hai cánh khép quá một chút rồi xoè về đúng chỗ",
  spec: voCanh(880, {
    canh: "120S -14, 330S 82, 370L 82, 545S -17, 695G 5, 830G 0",
    vong: { ty: "120S .2, 340S 1.15, 385L 1.15, 560O -1.15, 720G .25, 850G 0" },
  }),
  ve: {
    outline: netNan(2) + net("vong", VONG),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + net("vong", VONG) + netNan(),
    fill: khoet(ba(den, 12), mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + ba(mang),
  },
};
