import { rongRoc } from "../ky/money-transfer.mjs";
export default {
  y: "Đồng tiền là ròng rọc kẹp giữa hai sợi dây: hai mũi tên rụt sát vào làm đồng tiền vặn ngược, đuôi dây thò dài ra, rồi hai mũi cùng giật phắt văng ra ngoài khung, đồng tiền quay tít trọn một vòng theo dây, hai đuôi dây bị cuốn tụt vào, rồi đồng tiền khựng lại nhả đuôi dây ra",
  ...rongRoc(1040, {
    ten: "195S -3, 230L -3, 380G 2.9, 480O 4.3, 620L 4.3, 830G -.6, 970G 0", duoi: "195S -3, 230L -3, 450G 3.7, 600L 3.7, 850G -.5, 980G 0", quay: [42, 195, 220, 645, 12, 890],
  }),
};
