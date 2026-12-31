import goc, { nhanNut } from "../ky/arrow-corner-up-right.mjs";
export default {
  y: "Mũi trên rướn cao rồi giậm xuống làm cả góc lún nghiêng, xung chạy dọc nhánh vòng qua góc, tới nơi hất mũi phải bắn xa kéo góc bật nghiêng lại",
  spec: nhanNut(920,
    "215L 0, 300O -.6, 425L -.6, 525O 3.6, 595L 3.6, 760G -.8, 900G 0",
    "120S 2.2, 240F -3.7, 340L -3.7, 560G 1, 760G 0",
    { ty: "120S -.7, 240F 1.8, 340L 1.8, 560G -.4, 760G 0", tx: "425L 0, 525O .3, 595L .3, 760G -.4, 900G 0", r: "120S 3, 240F -6, 340L -6, 425G -5, 535O 6, 595L 6, 760G -1.5, 900G 0" },
    210, 450),
  ve: goc.ve,
};
