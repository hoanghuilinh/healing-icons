import { spec } from "./_td.mjs";
import goc, { cay } from "../ky/file-tree.mjs";
const DUR = 1040;
export default {
  y: "Thân cây thụp xuống rụt hai nhánh về, rồi vươn lên bắn nhánh trên ra hất tung tờ giấy thứ nhất, nhánh dưới chạy xuống vòng ra hất tung tờ thứ hai, mỗi tờ văng ra lộn nghiêng rồi rơi về đậu đúng đầu nhánh",
  spec: spec(DUR, {
    ...cay(DUR, {
      cay: { ty: "190S 1.3, 230L 1.3, 370F -1.4, 480G -1.2, 560S .5, 720G -.2, 860G 0" },
      nhanh1: "190S -3.4, 230L -3.4, 360F 0, 425O 3.2, 475L 3.2, 660G -.4, 800G 0", nhanh2: "215S -7.4, 295L -7.4, 490F 0, 555O 3.2, 605L 3.2, 790G -.4, 930G 0",
      to1: { s: "190S .8, 345L .8, 450O 1.1, 490L 1.1, 680G .96, 820G 1", tx: "190S -1.2, 345L -1.2, 440O 4, 485L 4, 680G -.5, 830G 0", ty: "190S .9, 345L .9, 445O -1.8, 485L -1.8, 680F .3, 830G 0", r: "190S 4, 345L 4, 455O -16, 495L -16, 690G 4, 850G 0" },
      to2: { s: "215S .8, 475L .8, 580O 1.1, 620L 1.1, 810G .96, 940G 1", tx: "215S -1.2, 475L -1.2, 570O 4, 615L 4, 810G -.5, 950G 0", ty: "215S -.5, 475L -.5, 575O 1.4, 615L 1.4, 810G -.2, 950G 0", r: "215S -4, 475L -4, 585O 16, 625L 16, 820G -4, 960G 0" },
    }),
  }, { tron: true }),
  ve: goc.ve,
};
