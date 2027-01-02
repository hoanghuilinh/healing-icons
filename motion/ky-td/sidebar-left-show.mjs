import { keoChun } from "../ky/sidebar-left-show.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Kéo dây chun: mũi V chụm cánh phóng sang phải, vách ghì lại phía sau một nhịp cho chun căng, rồi bị kéo bật chạy theo, khoang trái mở rộng gần gấp đôi, vách húc vào lưng làm mũi V xoè bẹt ra, trớn hất cả hộp chúi mũi, đuôi bên trái nhấc bổng, rồi hộp rơi xuống, vách trôi về, mũi V về sau",
  ...gon(keoChun(1000, {
    vach: "125L 0, 200S -.7, 220L -.7, 395G 4.95, 585L 4.95, 775G -.5, 885S .12, 970S 0",
    mui: "105S -.9, 120L -.9, 240O 1.65, 324L 1.65, 390O 2, 600L 2, 795G -.4, 930S 0", cup: "105L 0, 205O 11, 320L 11, 396O -11, 595L -11, 775G 4, 920S 0",
    ca: { o: "21.6667 21.3333", r: "120L 0, 220S -1, 330S 0, 485O 11, 560L 11, 715F -1, 820S .4, 930S 0", tx: "330L 0, 480O 1.4, 560L 1.4, 715S 0" },
  })),
};
