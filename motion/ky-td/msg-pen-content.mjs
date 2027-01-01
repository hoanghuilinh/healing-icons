import goc, { xuongDong } from "../ky/msg-pen-content.mjs";
import { spec } from "./_td.mjs";
const DUR = 980;
export default {
  y: "Bút tung lên khỏi miệng bong bóng trong lúc dòng dưới xoá lùi, cắm phập xuống làm bong bóng lún rồi viết một mạch dài, đuôi bút vung từ thấp lên dựng đứng, bong bóng lăn hẳn theo tay viết, bút hất lên bay về thì dòng thu lại vừa khít",
  spec: spec(DUR, xuongDong(DUR, {
    T: [20, 190, 275, 565, 600, 765],
    but: { tx: "140S 1.3, 275F -1.6, 295L -1.6, 565S 2.7, 585L 2.7, 690S 1.6, 830G -.2, 940G 0", ty: "140S -1.9, 275F 3.95, 570L 3.95, 690S -1.6, 830G -.15, 940G 0", r: "140S -7, 275F 10, 295L 10, 565S -34, 585L -34, 700S 5, 830G 1, 940G 0" },
    than: { r: "270L 0, 355O -9, 565S 14, 610L 14, 800G -3, 930G 0", ty: "270L 0, 335O 1.1, 480S 0", tx: "355L 0, 565S .8, 610L .8, 800G 0" }, v: 3,
  }), { tron: true }),
  ve: goc.ve,
};
