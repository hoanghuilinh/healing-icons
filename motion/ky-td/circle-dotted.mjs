import { chuoi, giot, bau, HAT, VE } from "../ky/circle-dotted.mjs";
const R = 9.6667, D = giot(7.2, 14.6), DT = giot(7.2, 14.6, 1.2), cao = (i) => Math.min(i, 16 - i);
// Lúc rời đinh mỗi hạt một hướng: lệch theo bán kính (RA) và dọc vòng (DOC, độ), không đều để khỏi thành ngôi sao.
const RA = [0.5, -0.9, 0.9, 0.1, 1.1, -0.6, 0.8, -1, 0.4, 1.1, -0.1, 0.6, -0.3, 1, -1, 0.3], DOC = [2, -3, 1, 4, -2, 2, -4, 1, 3, -2, 0, 1, 3, -1, 2, -4];
const bay = (k, y) => HAT.map((_, i) => { const a = (i * 22.5 + DOC[i] * k) * Math.PI / 180, r = 9.5 + RA[i] * k; return [12 + (r + 0.6) * Math.sin(a), 12 + y - r * Math.cos(a)]; });
const B1 = bay(1, -3.8), B2 = bay(1.05, -4);
export default {
  y: "Giật chuỗi khỏi đinh: chuỗi hạt trĩu thật sâu thành giọt dài, đung đưa, rồi bị giật phắt lên, các hạt tuột khỏi đinh tung tán loạn lên khỏi khung, rồi rơi lộp độp về vòng, hạt dưới cùng chạm trước, hạt trên đinh về sau cùng",
  spec: chuoi(1050, {
    dang: (i) => { const ve = 40 + Math.round((8 - cao(i)) * 0.5); return [[6, "S", bau(R + 0.3, R - 0.6)], [7, "L", bau(R + 0.3, R - 0.6)], [16, "S", D], [21, "S", DT], [25, "S", D], [33, "O", B1], [34 + Math.round((8 - cao(i)) * 0.4), "L", B2], [ve, "F", HAT.map(([x, y]) => [x, y + 0.2])], [ve + 5, "S", HAT.map(([x, y]) => [x, y - 0.2])], [Math.min(63, ve + 14), "S", HAT]]; },
    nen: [[6, "S", 0, 0, 1, 0.93], [7, "L", 0, 0, 1, 0.93], [16, "S", 0, 4.93, 0.745, 0.745], [21, "S", 0.6, 4.93, 0.745, 0.745], [25, "S", 0, 4.93, 0.745, 0.745], [33, "O", 0, -3.8, 0.92, 0.86], [36, "L", 0, -3.9, 0.92, 0.84], [43, "F", 0, 0.2, 0.96, 0.92], [50, "S", 0, 0, 0.99, 0.98], [60, "S", 0, 0, 1, 1]],
    nem: { sy: "7L 1, 16S 1.38, 25L 1.38, 31S 1", ty: "25L 0, 33O -1.9, 36L -1.9, 43F 1.2, 50S .3, 60S 0" },
    root: { r: "8L 0, 17S 12, 24S -9, 31S 0" },
  }),
  ve: VE,
};
