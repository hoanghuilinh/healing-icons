import { H } from "../ky/position-bottom-left.mjs";
import { datO, roi } from "../ky/position-bottom.mjs";
export default {
  y: "Chó về ổ: ô nhổm dậy khỏi góc dưới trái, vừa xoay nửa vòng vừa đi trọn một vòng lớn quanh ổ, húc chấm phía trên, gạt chấm bên phải, vòng hẳn ra ngoài dưới đáy, rồi ngồi phịch xuống quá ra ngoài góc, bẹp ra, phồng lại và trườn về đúng chỗ",
  ...datO(1100, H, {
    o: { deu: 90, r: "140S -9, 175L -9, 620S 188, 690S 180", tx: "140S -.5, 175L -.5, 290S .8, 440S 5.2, 600S -1.6, 700S -4.4, 760L -4.4, 900S .7, 1020S 0", ty: `140S .5, 175L .5, 320S -5.6, 495S 4.7, 600S -1, ${roi(600, -1, 705, 4.4)}, 760L 4.4, 900S -.7, 1020S 0` },
    dang: { b: "685L 0, 725O 1.7, 760L 1.7, 890S -.3, 990S 0", l: "685L 0, 725O -1.2, 760L -1.2, 890S 0", r: "685L 0, 725O -1.2, 760L -1.2, 890S 0" },
  }),
};
