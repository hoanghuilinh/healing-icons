import { H } from "../ky/share-up-right.mjs";
import { hopMem, veHop } from "../ky/share-up-left.mjs";
import { nhan } from "../ky/pict-in-pict-bottom-left.mjs";
const DUR = 1200, LOM = "150S -.9, 200L -.9, 333.333S 2.8, 500L 2.8, 600O 6.4, 733.333L 6.4, 916.667S -.9, 1050S 0";
const B = hopMem(DUR, H, {
  ten: {
    mui: "150O -3, 200L -3, 316.667S -2.2, 366.667S -3.2, 433.333S -2, 500L -2, 616.667O 6.8, 716.667L 6.8, 883.333S -1, 1050S 0", duoi: "150O -2.6, 200L -2.6, 316.667S -2.4, 366.667S -3, 433.333S -3, 500L -3, 633.333O 6.4, 716.667L 6.4, 883.333S -1, 1050S 0",
    nghieng: "200L 0, 283.333S 5, 366.667S -5, 433.333S 4, 500S 0", cup: "150S 6, 500L 8, 600O -4, 733.333L -4, 950S 0",
  }, tam: 6,
  hop: { o: "3.6667 20.3333", r: "516.667L 0, 633.333O -6, 733.333L -6, 900S 2, 1033.333S 0", tx: "516.667L 0, 633.333O -1.2, 733.333L -1.2, 916.667S 0", ty: "516.667L 0, 633.333O 1, 733.333L 1, 916.667S 0" },
  mem: { lom: LOM, ma: nhan(LOM, 0.06), mb: nhan(LOM, 0.06), phong: "200L 0, 333.333S .7, 500L .7, 566.667O 0", gan: "500L 0, 600O -.8, 733.333L -.8, 916.667S 0" },
});
export default {
  y: "Tuýp kem bị nghẹt: bóp góc lần đầu mũi tên kẹt cứng trong miệng lắc lư, cả tuýp phồng căng bốn bề, bóp thêm phát nữa thì nút bật, mũi tên phụt cả thân ra ngoài, tuýp xẹp lép giật lùi, rồi phồng lại hút mũi tên về",
  spec: B.spec, ve: veHop(H, B.nac),
};
