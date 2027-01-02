import { cuaDoi } from "../ky/sidebar-left-3-hide.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Xông qua cửa quán: mũi tên lùi lấy đà rồi lao sang trái, hai cánh mũi gạt hai nửa vách bật tung về phía trái, cả vách bị dồn tới sát mép hộp, khoang trái hẹp dí lại, đà lao làm cả hộp chồm lên đứng trên góc trái dưới, rồi hai cánh cửa bật trở ra đẩy mũi tên về, hộp rơi xuống, cửa lắc nhẹ rồi khép thẳng",
  ...gon(cuaDoi(1000, {
    mui: "160S -1.15, 190L -1.15, 315F 1.6, 385O 3.2, 530L 3.2, 690G -.5, 815S .12, 930S 0", duoi: "160S -.9, 195L -.9, 325F 1.4, 395O 2.6, 530L 2.6, 700G -.4, 825S .1, 930S 0", cup: "190L 0, 305S -3, 385S -5, 530S 0",
    ban: "308L 0, 413O -2.05, 515L -2.05, 670G .5, 795S -.12, 890S 0", go: "306L 0, 403O 29, 475S 21, 515L 21, 680G -11, 790S 4, 890S 0",
    ca: { o: "2.6667 21.3333", r: "320L 0, 475O -11, 530L -11, 690F 1.2, 800S -.4, 900S 0", tx: "320L 0, 475O -.9, 530L -.9, 700S 0" },
  })),
};
