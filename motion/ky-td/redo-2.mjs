import { bua, veBua } from "../ky/redo-2.mjs";
import { quay } from "../ky/play-rotate-clockwise.mjs";
const DUR = 1100, B = bua(DUR, {
  r: quay(DUR, [[0, 150, 0, -58, 75, 75], [150, 550, -58, 372, 50, 33], [550, 650, 372, 375, 30, 30], [650, 766.667, 375, 386, 60, 20], [783.333, 950, 386, 360, 80, 80]]), s: "150S .94, 550L 1, 1000L 1",
  duoi: "150S -.25, 283.333S 0, 450L 0, 583.333S 1.05, 616.667L 1.05, 750S -.35, 916.667S 0",
  root: { o: "12 12", tx: "150S -1.2, 416.667L -1.2, 616.667S 1.7, 766.667F 1.7, 783.333L 1.7, 966.667S 0", ty: "150S .8, 416.667L .8, 600S -.4, 650L -.4, 766.667F 3.3, 783.333L 3.3, 883.333O -1.9, 1000F 0" },
});
export default {
  y: "Ném búa xích hụt tay: búa vung ngược thật sâu, quay vù trọn một vòng rồi văng đi, dây duỗi thẳng căng ra và lôi cả người ném bay bổng theo sang phải, búa rơi cắm xuống thì cả vòng rơi phịch, nẩy lên một cái, dây cuộn tròn lại",
  spec: B.spec, ve: veBua(B.nac),
};
