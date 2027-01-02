import { dayVach } from "../ky/sidebar-left-hide.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Đẩy cửa lùa: mũi V lùi lấy đà rồi đẩy vách trượt một mạch dài sang trái, khoang trái thu hẹp tới khi vách dính liền vào mép hộp, cú dồn xô cả hộp xiên hẳn sang trái trong khi đáy đứng yên, giữ một nhịp rồi hộp bật thẳng lại, vách bật về quá một chút hất mũi V về chỗ",
  ...gon(dayVach(980, {
    mui: "140S 1.2, 165L 1.2, 380G -7.1, 560L -7.1, 740G .7, 870S -.12, 960S 0", cup: "165L 0, 255S 7, 380O -10, 560L -10, 720G 3, 870S 0",
    ve: "560L -5.0533, 740G .5, 860S -.12, 950S 0", buong: 560,
    ca: { o: "12 21.3333", k: "140S -2, 170L -2, 300S 0, 450O 14, 550L 14, 725G -3.5, 850S 1, 950S 0", tx: "300L 0, 450O -.8, 550L -.8, 725G 0" },
  })),
};
