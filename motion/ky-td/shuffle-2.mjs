import { nhayDay, veNhay } from "../ky/shuffle-2.mjs";
const B = nhayDay(1000, {
  a: { vong: "150S -2.2, 183.333L -2.2, 333.333S 5, 366.667L 5, 533.333S -4.6, 566.667L -4.6, 733.333S 1, 900S 0" },
  b: { vong: "150S 2.2, 183.333L 2.2, 333.333S -5, 366.667L -5, 533.333S 4.6, 566.667L 4.6, 733.333S -1, 900S 0" },
  ca: { ty: "150S 1.5, 183.333L 1.5, 333.333S -5, 366.667L -5, 533.333S 4, 566.667L 4, 733.333S -.6, 900S 0" },
});
export default {
  y: "Quay dây nhảy: cả hai sợi cùng võng xuống lấy đà rồi vung vồng lên cao quá đầu, quật vòng xuống thấp, chỗ bắt chéo bay lên bay xuống theo nhịp, rồi dây căng phẳng lại",
  spec: B.spec, ve: veNhay(B.nac),
};
