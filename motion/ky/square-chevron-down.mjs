import { nhipGoc, veGoc } from "./chevron-down.mjs";
import { gocTron } from "./circle-chevron-down.mjs";
import { nhipHop, veHop } from "./square-caret-down.mjs";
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
  y: "Quyển sách rơi gáy: hai cánh khép nhọn lại như gập sách, rơi cắm gáy xuống đáy hộp, rồi bìa trái đổ ập sang bên, bìa phải đổ theo sau một nhịp, hộp lún và bè ngang đón từng bìa, rồi hai cánh gập về góc cũ",
  ...hopChevron(920, H, {
    h: { o: "12 21.3333", ty: "325L 0, 385O .8, 480L .8, 660S -.35, 810G 0", r: "400L 0, 450O -1.8, 465L -1.8, 530O 1, 670S -.3, 790G 0" },
    duoi: "325L 0, 385O 1.1, 530L 1.1, 680S 0", trai: "405L 0, 455O .8, 530L .8, 680S 0", phai: "435L 0, 485O .8, 540L .8, 690S 0",
  }, {
    c: { ty: "170S -1.4, 205L -1.4, 330F 2.7, 385O 3.7, 535L 3.7, 740S -.35, 870G 0" },
    mb: "170S -19, 325L -20, 450S 26, 535L 26, 730S -3, 850G 0", ma: "170S -19, 345L -20, 482S 26, 545L 26, 745S -3, 860G 0",
    cb: "200L 0, 325S -3, 390S -8, 462S 3, 540S 0", ca: "200L 0, 325S -3, 420S -8, 494S 3, 570S 0",
  }, 0.16),
};
