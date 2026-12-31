import { spec } from "./_td.mjs";
import goc, { doiDong } from "../ky/message-content.mjs";
const DUR = 940;
export default {
  y: "Như đang sửa câu: dòng trên xoá lùi còn một mẩu trong lúc dòng dưới viết vọt dài ra, bên nặng chữ kéo bong bóng chao hẳn sang phải, rồi hai dòng trả độ dài cho nhau và bong bóng lắc về",
  spec: spec(DUR, doiDong(DUR, {
    dong: ["145O 12, 180L 12, 385S 2.4, 500L 2.4, 710G 11.3, 860G 10.6667", "170O 4.6, 220L 4.6, 425S 11.9, 515L 11.9, 740G 6.4, 890G 7"],
    than: { r: "70L 0, 220S -4, 285L -4, 470S 11, 540L 11, 755G -4, 910G 0", ty: "285L 0, 470S -.4, 540L -.4, 755G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
