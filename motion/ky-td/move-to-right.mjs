import { doNguoi } from "../ky/move-to-right.mjs";
export default {
  y: "Hai quân cờ: khung đứt ngả lui lấy đà rồi đổ ập sang phải, vai trên húc vào ô, ô chao theo nghiêng hẳn ra ngoài mép phải trên một chân, chực đổ, khựng một nhịp, rồi ô dội về đẩy khung đứt dựng dậy, cả hai lắc nhẹ rồi đứng thẳng",
  ...doNguoi(1020, {
    nga: "165S -6, 210L -6, 350F 9, 455O 21, 500L 21, 710S -3.5, 870S 0", day: "165L 0, 455S 1.1, 525L 1.1, 710S 0",
    o: { tx: "340L 0, 450O 2.1, 535L 2.1, 690S -.4, 850S 0", r: "340L 0, 450O 9, 535L 9, 690F -1.8, 850S 0" }, bep: "340L 0, 410O 1, 460L 1, 600S 0", dai: "346L 0, 410O .4, 460L .4, 600S 0",
  }),
};
