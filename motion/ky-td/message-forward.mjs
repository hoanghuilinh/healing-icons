import { spec } from "./_td.mjs";
import goc, { vungTen } from "../ky/message-forward.mjs";
const DUR = 960;
export default {
  y: "Mũi tên rụt lại cuộn chúc đầu xuống, rồi vung một vòng cung lớn từ dưới lên, lôi cả bong bóng ngả ngửa và chồm tới, mới hạ xuống chỉ thẳng sang phải, bong bóng đung đưa về",
  spec: spec(DUR, vungTen(DUR, {
    uon: "200S 47, 240L 47, 455S -26, 515L -26, 690G 9, 850G 0",
    dai: "200S -1.3, 240L -1.3, 455S 1.9, 515L 1.9, 690G -.6, 840G 0",
    than: { r: "50L 0, 215S 5, 270L 5, 485S -13, 545L -13, 740G 4, 920G 0", tx: "50L 0, 215S -1.2, 270L -1.2, 485S 3.4, 545L 3.4, 740G -.5, 920G 0", ty: "290L 0, 485S -1.6, 545L -1.6, 700F .3, 840G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
