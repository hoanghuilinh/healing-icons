import { spec } from "./_td.mjs";
import goc, { bangHo } from "../ky/clipboard-arrow-in.mjs";
import { boKep } from "../ky/clipboard-content.mjs";
export default {
  y: "Miệng bảng mở rộng, mũi tên lùi hẳn ra tận cửa rồi lao thẳng vào lòng bảng, hích tấm bảng văng bổng sang trái quanh cái kẹp như bảng treo trên tường bị đấm, kẹp rung lách cách, bảng đu qua đu lại rồi nằm yên",
  spec: spec(1000, {
    ten: { o: "15 13.6667", tx: "185S 4.4, 210L 4.4, 365F -3.4, 475O -6.7, 520L -6.7, 720G 1, 870G 0", sx: "185S .9, 210L .9, 340F 1.1, 410O .92, 540G 1" },
    ...bangHo("12 3.6667", { r: "355L 0, 475O 17, 515L 17, 700G -6, 870G 0", tx: "355L 0, 475O -1.2, 515L -1.2, 700G .4, 870G 0" }, "0L 0, 120S .34, 335L .34, 470G 0", "0L 0, 120S .09, 335L .09, 470G 0", { sy: "120S 2.2, 300L 2.2, 430G 1.15, 560L 1.15, 740G 1", sx: "300L 1, 430O 2.1, 560L 2.1, 760G 1" }),
    ...boKep({ r: "360L 0, 425O -16, 505G 5, 585G -13, 670G 10, 765G -5, 860G 0", mo: [[360, 410, 750, 850]] }),
  }, { tron: true }),
  ve: goc.ve,
};
