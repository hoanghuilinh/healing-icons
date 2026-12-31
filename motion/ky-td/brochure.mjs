import { spec } from "./_td.mjs";
import goc, { gapBa } from "../ky/brochure.mjs";
export default {
  y: "Tờ gấp khép chặt chúi xuống lấy đà, rồi nhấc bổng ngả ra sau, mặt trước mở toang về phía người xem quanh nếp gấp trái, mặt sau trượt xa sang trái theo sau, rồi rơi xuống khép phập lại, mặt sau trượt vào khớp",
  spec: spec(1000, {
    root: { o: "12 22", ty: "165O 1, 220L 1, 450O -2.6, 515L -2.6, 680F .6, 830G 0", r: "165O 2, 220L 2, 450O -7, 515L -7, 680F 1.5, 830G 0" },
    ...gapBa(1000, {
      ngang: "165O -.8, 220L -.8, 450O -5.4, 515L -5.4, 675F 0, 755O -.6, 890G 0", doc: "165O -2, 220L -2, 450O 3.4, 515L 3.4, 675F 0, 755O -1.4, 890G 0",
      sau: "165O 1, 250L 1, 490O -3.8, 550L -3.8, 720F .7, 890G 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
