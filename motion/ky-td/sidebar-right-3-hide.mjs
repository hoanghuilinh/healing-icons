import { cuaKet } from "../ky/sidebar-right-3-hide.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Đẩy cửa kẹt: mũi tên lùi lấy đà rồi thúc vào vách, vách kẹt cứng nên mũi tên co ngắn lại và đẩy cả hộp trượt hẳn sang phải, hộp khựng lại thì vách bung, mũi tên phóng theo và dừng trước mép phải, vách theo đà sập liền vào mép, thanh bên biến mất, giữ một nhịp rồi vách bật ra gặp mũi tên, đẩy nó về, hộp trượt về quá một chút rồi yên",
  ...gon(cuaKet(1020, {
    mui: "105S -1.1, 118L -1.1, 180F 0, 210O .4, 318L .4, 410G 3.4, 590L 3.4, 750G -.55, 870S .1, 960S 0", duoi: "105S -.9, 118L -.9, 185F .6, 270O 3.8, 322L 3.8, 430G 3, 590L 3, 765G -.5, 880S .1, 960S 0", cup: "118L 0, 180S 3, 235O -7, 322L -7, 370S 6, 425O -5, 590L -5, 730S 0",
    cua: "177L 0, 210O .4, 318L .4, 430G 6, 560L 6, 735G -.55, 870S .1, 960S 0",
    ca: { o: "12 20.3333", tx: "180L 0, 310G 3.6, 365S 3, 415L 3, 475O 4.5, 565L 4.5, 780G -.7, 930S 0", k: "180L 0, 265S -5, 345S 2, 450S 0" },
  })),
};
