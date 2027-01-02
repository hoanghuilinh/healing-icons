import { mietVach } from "../ky/sidebar-right-hide.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Miết vách vào mép: mũi V ngóc lên lùi lấy đà, ép đầu trên của vách dính vào mép phải rồi miết một đường xuống, vách lượn theo và dán dần vào mép từ trên xuống tới đáy, sức miết đẩy cả hộp ngả sang phải, thanh bên biến mất, giữ một nhịp rồi hộp ngả về, vách bong ra đẩy mũi V về chỗ",
  ...gon(mietVach(1100, {
    mui: { tx: "180S -1.3, 215L -1.3, 480S 7.8, 695L 7.8, 875G -.5, 990S .1, 1075S 0", ty: "180S -2, 325L -2, 515S 2, 615G 0", cup: "215L 0, 325S 8, 480L 8, 560S -3, 695L -3, 860S 2, 1000S 0" },
    miet: [215, 515], chay: "515L 0, 600L 1", ve: "695L 0, 875G -6.5, 990S -5.85, 1075S -6",
    ca: { o: "22 21.3333", tx: "180S -.4, 300S 0, 510S 2.8, 690L 2.8, 890S -.4, 1030S 0", r: "290L 0, 530S 5, 690L 5, 860F 0, 925O -1, 1040S 0" },
  })),
};
