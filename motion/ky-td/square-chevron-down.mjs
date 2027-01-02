import { roi } from "../ky/square-caret-down.mjs";
import { hopChevron, H } from "../ky/square-chevron-down.mjs";
export default {
  y: "Quyển sách dày rơi gáy: hai cánh khép nhọn lại như gập sách, rơi nện gáy xuống làm hộp tụt khỏi khung, hai bìa đổ ập ra hai bên làm hộp bè ngang, nẩy nhẹ lệch nhịp nhau một cái, rồi hộp bật lên và hai cánh gập về góc cũ",
  ...hopChevron(1060, H, {
    h: { ty: "180S -.3, 210L -.3, 358L 0, 470S 4.7, 560L 4.7, 770S -1.2, 940G 0" },
    duoi: "351L 0, 425O 1.3, 575L 1.3, 740S 0", trai: "430L 0, 500O 1.1, 580L 1.1, 745S 0", phai: "430L 0, 500O 1.1, 580L 1.1, 745S 0",
  }, {
    c: { ty: `180S -1.3, 220L -1.3, ${roi(220, -1.3, 360, 2.6)}, 430O 3.85, 580L 3.85, 820S -.5, 990G 0` },
    mb: "180S -21, 380L -22, 505S 25, 550S 18, 600S 23, 820S -4, 980G 0", ma: "180S -21, 380L -22, 505S 25, 517L 25, 567S 18, 617S 23, 825S -4, 980G 0",
    ...Object.fromEntries(["ca", "cb"].map((k) => [k, "200L 0, 345S -4, 435S -9, 515S 3, 600S 0"])),
  }, 0.25),
};
