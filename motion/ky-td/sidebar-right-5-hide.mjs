import { gapDoi } from "../ky/sidebar-right-5-hide.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Húc oằn vạch: mũi V lùi lấy đà rồi húc đúng giữa vạch, vạch oằn theo đầu mũi, giữa vạch chạm mép phải trước, hai đầu quất theo, cả vạch dán bẹp vào mép, cú đập hất cả hộp xê sang phải và chúi đầu, giữ một nhịp rồi hộp ngả về, vạch bật ra đẩy mũi V về chỗ",
  ...gon(gapDoi(1000, {
    mui: "140S -1.4, 160L -1.4, 365S 5.37, 570L 5.37, 770G -.55, 885S .1, 970S 0", cup: "160L 0, 250S 8, 395L 8, 470S -4, 575L -4, 760G 3, 900S 0",
    ve: "570L 3.94, 750G -.6, 885S .15, 970S 0", buong: 570, dau: "264L 0, 336S 2.2, 384F 3.94, 573L 3.94, 758G -.7, 893S .15, 972S 0",
    ca: { o: "20.3333 21.3333", tx: "140S -.4, 240S 0, 350L 0, 398S .8, 505O 3.7, 585L 3.7, 800G -.5, 940S 0", r: "396L 0, 505O 8, 580L 8, 745F 0, 810O -1.2, 930S 0" },
  })),
};
