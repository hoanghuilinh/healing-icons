import { spec } from "./_td.mjs";
import goc, { cayBia } from "../ky/folder-tree.mjs";
const DUR = 1040;
export default {
  y: "Cả cây lún xuống, hai nhánh rụt về, hai tấm bìa xẹp lép, rồi thân cây vươn lên bắn nhánh trên ra, bìa thứ nhất bị hích nghiêng hẳn quanh góc đáy phải, chưa kịp sập thì nhánh dưới đã hích tới bìa thứ hai, mỗi bìa sập xuống bẹp ra rồi phồng lại",
  spec: spec(DUR, {
    ...cayBia(DUR, {
      cay: { ty: "190S 1.4, 230L 1.4, 370F -1.2, 480G -1, 580S .5, 740G 0" },
      nhanh1: "190S -2, 230L -2, 360F 0, 435O 2.8, 495L 2.8, 670G -.4, 800G 0", nhanh2: "215S -2, 330L -2, 490F 0, 565O 2.8, 620L 2.8, 795G -.4, 920G 0",
      to1: { tx: "190S -1.7, 335L -1.7, 440O .8, 500L .8, 640F 0", ty: "190S 1.2, 335L 1.2, 440O -1.3, 495L -1.3, 640F .4, 800G 0", sy: "190S .8, 347L .8, 440O 1.1, 495L 1.08, 640F 1, 695O .82, 800G 1.05, 910G 1", sx: "190S 1.05, 347L 1.05, 440O .97, 640L 1, 695O 1.06, 800G .99, 910G 1", r: "347L 0, 450O 26, 500L 26, 640F 0" },
      to2: { tx: "215S -1.7, 465L -1.7, 570O .8, 625L .8, 765F 0", ty: "215S 1.2, 465L 1.6, 570O 1.6, 625L 1.6, 765F .4, 900G 0", sy: "215S .8, 477L .8, 570O 1.08, 625L 1.06, 765F 1, 820O .82, 920G 1.04, 1010G 1", sx: "215S 1.05, 477L 1.05, 570O .97, 765L 1, 820O 1.06, 920G .99, 1010G 1", r: "477L 0, 580O 22, 630L 22, 765F 0" },
    }),
  }, { tron: true }),
  ve: goc.ve,
};
