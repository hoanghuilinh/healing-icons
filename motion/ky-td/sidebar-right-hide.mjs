import { mietVach } from "../ky/sidebar-right-hide.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Miết vách vào mép: mũi V ngóc lên lùi lấy đà, ép đầu trên của vách dính vào mép phải rồi miết một đường xuống, vách lượn theo và dán dần vào mép từ trên xuống tới đáy, sức miết đẩy cả hộp ngả sang phải, thanh bên biến mất, giữ một nhịp rồi hộp ngả về, vách bong ra đẩy mũi V về chỗ",
  ...gon(mietVach(1040, {
    mui: { tx: "140S -1.3, 155L -1.3, 420S 7.8, 635L 7.8, 815G -.5, 930S .1, 1015S 0", ty: "140S -2, 265L -2, 455S 2, 655L 2, 835S -.2, 960S 0", cup: "155L 0, 265S 8, 420L 8, 500S -3, 635L -3, 800S 2, 940S 0" },
    miet: [155, 455], chay: "455L 0, 540L 1", ve: "635L 0, 815G -6.5, 930S -5.85, 1015S -6",
    ca: { o: "22 21.3333", tx: "140S -.4, 240S 0, 450S 1.9, 630L 1.9, 830S -.4, 970S 0", r: "230L 0, 470S 8, 630L 8, 800F 0, 865O -1.4, 980S 0" },
  })),
};
