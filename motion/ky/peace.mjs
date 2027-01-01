import { spec, net, mang, khoet, den } from "./_dung.mjs";
const DIA = "M12 1.3333C6.1185 1.3333 1.3333 6.1185 1.3333 12S6.1185 22.6667 12 22.6667S22.6667 17.8815 22.6667 12S17.8815 1.3333 12 1.3333Z", VONG = "M21.6667 12A9.6667 9.6667 0 1 1 2.3333 12A9.6667 9.6667 0 1 1 21.6667 12Z";
const R = 10.6667, C = Math.SQRT1_2, n4 = (v) => +v.toFixed(4);
/** Một nan bề rộng 2 từ tâm ra mép đĩa theo hướng (ux, uy), đầu ngoài cong theo mép đĩa; r lớn hơn đĩa khi dùng để khoét. */
const nan = (ux, uy, r = R) => { const h = Math.sqrt(r * r - 1), p = (a, b) => `${n4(12 + a * ux - b * uy)} ${n4(12 + a * uy + b * ux)}`; return `M${p(0, -1)}L${p(h, -1)}A${r} ${r} 0 0 1 ${p(h, 1)}L${p(0, 1)}A1 1 0 0 1 ${p(0, -1)}Z`; };
// Mảng rỗng ở hai bên cột: không vẽ gì, chỉ nới khung bao, để cạnh thẳng đứng không bị Chromium cắt răng cưa khi vòng nghiêng.
const NOI = "M6 12h0zM18 12h0z", COT = (r) => nan(0, 1, r) + nan(0, -1, r) + NOI;
const ba = (f, r) => f("vong", COT(r)) + f("trai", nan(-C, C, r)) + f("phai", nan(C, C, r));
const COTN = "M11 2.3333A1 1 0 0 1 13 2.3333V21.6667A1 1 0 0 1 11 21.6667Z" + NOI, NAN = [["trai", "M12 12L5.1649 18.8351"], ["phai", "M12 12L18.8351 18.8351"]], netNan = (c) => mang("vong", COTN, c) + NAN.map(([n, d]) => net(n, d, c)).join("");
/** Hai nan chéo vỗ như đôi cánh quanh tâm: canh là góc giơ lên so với lúc nghỉ, không quá 28 để nan luôn chếch xuống dưới đường ngang (quá ngang thành hình khác hẳn nghĩa), hai bên đối xứng; vong: cả huy hiệu. */
export const voCanh = (dur, { canh, vong }) => {
  const doi = canh.replace(/ (-?)([\d.]+)(?=,|$)/g, (_, a, b) => ` ${a || +b === 0 ? "" : "-"}${b}`);
  return spec(dur, { vong: { o: "12 12", ...vong }, trai: { o: "12 12", up: "vong", r: canh }, phai: { o: "12 12", up: "vong", r: doi } });
};
export default {
  y: "Hai nan chéo nhấc lên như đôi cánh bồ câu, luôn chếch xuống, rồi vỗ mạnh khép sát vào cột làm cả vòng nhấc lên, xoè ra vỗ thêm nhịp nữa nhẹ hơn, vòng lún xuống rồi yên",
  spec: voCanh(900, {
    canh: "130S 26, 155L 26, 300S -24, 335L -24, 450S 22, 575S -16, 720G 3, 860G 0",
    vong: { ty: "130S 1.1, 160L 1.1, 325S -1.15, 455S .7, 590S -.9, 745G .25, 870G 0" },
  }),
  ve: {
    outline: netNan(2) + net("vong", VONG),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + net("vong", VONG) + netNan(),
    fill: khoet(ba(den, 12), mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + ba(mang),
  },
};
