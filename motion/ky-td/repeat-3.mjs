import { spec } from "./_td.mjs";
import { haiRoi, veHaiRoi } from "../ky/repeat-3.mjs";
import { k60 } from "../ky/repeat-2.mjs";
const DUR = 1000, N = { tx: k60("9S -3.2, 12L -3.2, 18F 5.2, 24L 5.2, 38S -1, 48S 0"), uon: k60("0L 90, 9S 128, 12L 128, 15F 80, 19L 0, 23O -68, 27L -68, 37S 110, 48S 90"), dai: "0L 4" };
const B = haiRoi(DUR, { ...N, r: k60("9S 4, 12L 4, 18F -7, 25L -7, 38S 2, 48S 0") }, { ...N, r: k60("9S 4, 12L 4, 18F -7, 25L -7, 38S 2, 48S 0") });
export default {
  y: "Hai cây roi cùng cuộn đuôi co về, cùng lúc quất ra hai phía lướt qua nhau vọt hẳn ra ngoài, đuôi lật ngược lên như đuôi bọ cạp, rồi cả hai rút về cuộn đuôi lại",
  spec: spec(DUR, B.bp, { tron: true }), ve: veHaiRoi(B.nac),
};
