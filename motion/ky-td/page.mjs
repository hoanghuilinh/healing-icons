import { spec } from "./_td.mjs";
import goc, { xepDong } from "../ky/page.mjs";
const DUR = 960;
export default {
  y: "Khối ảnh rơi xuống tận cuối trang, từng dòng chữ dạt ra cho qua rồi khép lại, ảnh nhảy vọt trở lại góc trên húc cả trang trượt sang phải, dòng ngắn bị xô sang phải, hai dòng dài trượt về trễ hơn",
  spec: spec(DUR, {
    giay: { o: "12 21.6667", ty: "130O -.6, 260G 0, 375O 2, 420L 2, 530G 1.5, 650O -.8, 680L -.8, 825G .2, 935G 0", tx: "420L 0, 530G -.6, 650O 3.6, 680L 3.6, 825G -.5, 935G 0", r: "130O -1, 260G 0, 375O -3, 420L -3, 530G -2, 650O -4, 680L -4, 825G .8, 935G 0" },
    anh: { o: "8.6667 7.3333", up: "giay", ty: "130O -.9, 345S 9, 425L 9, 585S -.8, 625L -.8, 770G .2, 890G 0", sx: "130O 1.1, 245G .9, 355G 1.1, 425L 1.1, 505G .9, 600G 1.08, 750G 1", sy: "130O .87, 245G 1.14, 355G .88, 425L .88, 505G 1.16, 600G .92, 750G 1" },
    ...xepDong(DUR, { x: "275L 6, 365O 0, 415L 0, 480G 6", ty: "275L 0, 365O -.3, 415L -.3, 520G 0", tx: "510L 0, 605O 1.1, 645L 1.1, 800G -.2, 915G 0" }, { x: "80L 0, 180S 6, 300L 6, 370O 1.5, 400L 1.5, 455G 6, 545L 6, 685S 0", ty: "240L 0, 355O -.5, 425L -.5, 520G 0", tx: "545L 0, 690O 1, 830G -.2, 930G 0" }, { x: "140L 0, 235S 6, 500L 6, 660S 0", tx: "560L 0, 705O 1.05, 850G -.2, 935G 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
