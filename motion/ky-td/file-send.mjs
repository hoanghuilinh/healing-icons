import { spec } from "./_td.mjs";
import goc, { tenPhong } from "../ky/file-send.mjs";
import { gap } from "../ky/file.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên lùi sâu vào trang như kéo dây cung rồi phóng vọt hẳn ra khỏi trang, đuôi níu dài rồi bật theo, tờ giấy giật lùi văng cả thân về sau, lướt thêm một nhịp; mũi tên quay về thì giấy đu trả lại rồi yên",
  spec: spec(DUR, {
    ...tenPhong(DUR, {
      v: 9,
      dau: "200S -3.6, 245L -3.6, 375F 2.4, 460O 3.4, 520L 3.4, 740G -.5, 880G 0", duoi: "200S -1.8, 265L -1.8, 350F -.2, 455O 4.6, 520L 3.9, 740G -.8, 880G 0",
      than: { o: "12 4", r: "200S -3.5, 245L -3.5, 345F 0, 495O 11, 535L 11, 745G -4, 900G 0", tx: "200S .8, 245L .8, 345F 0, 495O -1.7, 535L -1.7, 745G .4, 900G 0" },
    }),
    ...gap(DUR, "345L 1, 480O 1.2, 580G .5, 760G 1.15, 920G 1"),
  }, { tron: true }),
  ve: goc.ve,
};
