import { nhipGoc, veGoc } from "./chevron-down.mjs";
import { gocTron } from "./circle-chevron-down.mjs";
import { nhipHop, roi, veHop } from "./square-caret-down.mjs";
// ===== Dùng chung cho square-chevron-*: dấu góc mềm (nhipGoc ở chevron-down.mjs) nằm trong hộp kính của square-caret-down.mjs =====
/** H: gocTron(hướng, { n, them }); hop: như nhipHop; mui: { c: { tx, ty, r } dời cả dấu theo hộp, còn lại như nhipGoc (m, l, từng cánh ma mb ca cb la lb) }. */
export const hopChevron = (dur, H, hop, mui, nac) => {
  // `c` mang cả dấu góc đi (dời, xoay), các đốt chỉ còn gập và uốn: dữ liệu nhẹ.
  const { c, ...gap } = mui, G = Object.fromEntries(Object.entries(nhipGoc("g", H, gap, dur)).map(([k, v]) => [k, { ...v, up: "c" }])); G.c = { o: H.d.join(" "), ...c };
  const K = nhipHop(dur, hop, G, nac), ve = (c) => veGoc([{ ten: "g", hinh: H, c }]).outline;
  return { spec: K.spec, ve: veHop(K.hinh, ve, ve(1).replaceAll("currentColor", "#000")) };
};
export const H = gocTron(90, { n: 2 });
// ===== square-chevron-down: quyển sách rơi gáy =====
export default {
  y: "Quyển sách rơi gáy: hai cánh khép nhọn lại như gập sách, rơi cắm gáy xuống đáy hộp, hai bìa đổ ập ra hai bên làm hộp bè ngang, nẩy nhẹ lệch nhịp nhau một cái, rồi hai cánh gập về góc cũ",
  ...hopChevron(920, H, {
    h: { ty: "340L 0, 425S 1, 530L 1, 690S -.35, 830G 0" },
    duoi: "340L 0, 400O 1.1, 530L 1.1, 680S 0", trai: "410L 0, 470O .8, 540L .8, 690S 0", phai: "410L 0, 470O .8, 540L .8, 690S 0",
  }, {
    c: { ty: `170S -1.2, 210L -1.2, ${roi(210, -1.2, 342, 2.6)}, 400O 3.7, 535L 3.7, 740S -.35, 870G 0` },
    mb: "170S -19, 360L -20, 475S 26, 515S 20, 560S 24, 740S -3, 860G 0", ma: "170S -19, 360L -20, 475S 26, 485L 26, 530S 20, 575S 24, 745S -3, 860G 0",
    ...Object.fromEntries(["ca", "cb"].map((k) => [k, "200L 0, 325S -3, 410S -8, 485S 3, 560S 0"])),
  }, 0.16),
};
