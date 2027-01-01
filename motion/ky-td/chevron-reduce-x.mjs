import { spec } from "./_td.mjs";
import goc, { PHAI, TRAI } from "../ky/chevron-reduce-x.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 1000;
// Khác bản trong khung: mỏ trái mổ dồn hai cái, mỏ phải mổ trả một cái thật mạnh.
export default {
  y: "Mỏ trái ngả hẳn ra ngoài khung rồi mổ dồn hai cái, cái sau hất mỏ phải văng khỏi khung, mỏ phải lao về mổ trả một cái đẩy mỏ trái bật ngược, rồi cả hai về chỗ",
  spec: spec(DUR, {
    ...nhipGoc("t", TRAI, { tien: "160S -5.2, 175L -5.2, 290G 1.9, 355S -.4, 460S 4.3, 560L 4.3, 710S -5.4, 870G .4, 965G 0", m: "160S 11, 175L 11, 285S -14, 355S 4, 455S -15, 560L -12, 700S 13, 870G -4, 970G 0" }, DUR),
    ...nhipGoc("p", PHAI, { tien: "212L 0, 312S -2.2, 418L -2.2, 515S -6.2, 522L -6.2, 668S 1.9, 705L 1.9, 860G -.3, 965G 0", m: "215L 0, 305S 10, 405S 4, 510S 13, 522L 13, 658S -15, 705L -12, 860G 3, 970G 0" }, DUR),
  }, { tron: true }),
  ve: goc.ve,
};
