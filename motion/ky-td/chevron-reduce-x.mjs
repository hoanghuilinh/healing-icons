import { spec } from "./_td.mjs";
import goc, { PHAI, TRAI } from "../ky/chevron-reduce-x.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 1000;
// Khác bản trong khung: mỏ trái mổ dồn hai cái, mỏ phải mổ trả một cái thật mạnh.
export default {
  y: "Mỏ trái ngả hẳn ra ngoài khung rồi mổ dồn hai cái, cái sau hất mỏ phải văng khỏi khung, mỏ phải lao về mổ trả một cái đẩy mỏ trái bật ngược, rồi cả hai về chỗ",
  spec: spec(DUR, {
    ...nhipGoc("t", TRAI, { tien: "160S -5.2, 175L -5.2, 290G 1.9, 355S -.4, 460S 4.3, 545L 4.3, 695S -5.4, 860G .4, 965G 0", m: "160S 11, 175L 11, 285S -14, 355S 4, 455S -15, 545L -12, 685S 13, 860G -4, 970G 0" }, DUR),
    ...nhipGoc("p", PHAI, { tien: "212L 0, 312S -2.2, 372L -2.2, 485S -6.2, 500L -6.2, 655S 1.9, 700L 1.9, 860G -.3, 965G 0", m: "215L 0, 305S 10, 380S 4, 480S 13, 500L 13, 645S -15, 700L -12, 860G 3, 970G 0" }, DUR),
  }, { tron: true }),
  ve: goc.ve,
};
