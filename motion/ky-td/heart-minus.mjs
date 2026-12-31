import { spec } from "./_td.mjs";
import goc, { neTim } from "../ky/heart-minus.mjs";
const DUR = 960, { bp } = neTim(DUR,
  { r: "200L 0, 355O -20, 430L -20, 580F 5, 690G -2, 840G 0", tx: "200L 0, 355O -1, 430L -1, 580F 0", ty: "200L 0, 355O -2.4, 430L -2.4, 580F 1.8, 635L 1.8, 765G -.6, 895G 0", sx: "200L 1, 355O .95, 430L .95, 580F .99, 640O 1.04, 765G .98, 895G 1", sy: "200L 1, 355O 1.06, 430L 1.06, 580F 1, 640O .88, 765G 1.05, 895G 1" },
  [[0, "L", 15.3333, 22], [150, "G", 19.4, 22.2], [175, "L", 19.4, 22.2], [315, "O", 11.8, 20.2], [430, "L", 11.8, 20.2], [595, "G", 16, 23.2], [765, "G", 15.3333, 22]]);
export default {
  y: "Dấu trừ co ngắn lùi ra lấy đà rồi phóng dài thúc vào sườn quả tim, tim nhảy bật lên ngả hẳn ra né, dấu trừ rút về thì tim rơi phịch xuống thấp hơn một nấc, bẹp lại rồi nhổm về chỗ",
  spec: spec(DUR, bp, { tron: true }),
  ve: goc.ve,
};
