import { spec } from "./_td.mjs";
import goc from "../ky/copies-4.mjs";
export default {
  y: "Xoè bài rồi phe phẩy: ba lá gom gốc xoè thành chiếc quạt rộng, cả quạt phẩy một cái sang trái, một cái sang phải, rồi chụm đánh xoạch và trải lại thành bậc chéo",
  spec: spec(1000, {
    root: { o: "4 20", r: "270L 0, 390S -17, 530S 13, 660S 0" },
    truoc: { o: "16.6667 7.3333", tx: "110S -1.2, 300S -1.6, 540L -1.6, 690S .8, 840G 0", ty: "110S 1.2, 300S 9, 540L 9, 690S -.8, 840G 0", r: "110L 0, 300S 31, 540L 31, 680S -4, 820G 0" },
    giua: { o: "12 12", tx: "130L 0, 300S 1, 540L 1, 690G 0", ty: "130L 0, 300S -1, 540L -1, 690G 0" },
    sau: { o: "7.3333 16.6667", tx: "110S 1.2, 300S .2, 540L .2, 690S -.8, 840G 0", ty: "110S -1.2, 300S -8.6, 540L -8.6, 690S .8, 840G 0", r: "110L 0, 300S -31, 540L -31, 680S 4, 820G 0" },
  }),
  ve: goc.ve,
};
