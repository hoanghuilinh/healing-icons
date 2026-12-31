import { spec } from "./_td.mjs";
import goc, { than, oDong } from "../ky/list-tree.mjs";
const DUR = 1040;
export default {
  y: "Thân cây thụp xuống rụt hai nhánh, hai ô bẹp lại thành hai dòng mỏng, rồi cây vươn lên, nhánh trên bắn ra làm dòng thứ nhất bung cao thành ô văng nghiêng, nhánh dưới bắn ra làm dòng thứ hai bung theo thúc ô trên nảy lên, tất cả rơi về hàng",
  spec: spec(DUR, {
    ...than(DUR, { cay: { ty: "190S 1.4, 230L 1.4, 370F -1.3, 500G -1.1, 580S .4, 740G 0" }, nhanh1: "190S -2, 230L -2, 355F 0, 410O 3.2, 465L 3.2, 660G -.3, 800G 0", nhanh2: "215S -2.7, 345L -2.7, 495F 0, 550O 3.2, 605L 3.2, 800G -.3, 940G 0" }),
    ...oDong(DUR, 1, { xep: "190S 1.5, 365L 1.5, 480G -1.1, 520L -1.1, 690G .4, 840G 0", o: { tx: "190S -1.8, 350L -1.8, 440O 3.2, 500L 3.2, 700G -.4, 850G 0", ty: "190S 1, 390L .9, 465G -.9, 505L -.9, 610O -1.7, 640L -1.7, 790F .3, 900G 0", r: "350L 0, 450O -9, 510L -9, 700G 3, 850G 0" } }),
    ...oDong(DUR, 2, { xep: "215S 1.5, 505L 1.5, 620G -1.1, 655L -1.1, 820G .4, 960G 0", o: { tx: "215S -1.8, 487L -1.8, 580O 3.2, 640L 3.2, 830G -.4, 980G 0", ty: "215S -.6, 520L -.6, 605O 1.2, 645L 1.2, 830G -.2, 970G 0", r: "487L 0, 590O 9, 645L 9, 830G -3, 980G 0" } }),
  }, { tron: true }),
  ve: goc.ve,
};
