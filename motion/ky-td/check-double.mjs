import { xoNhau } from "../ky/check-double.mjs";
export default {
  y: "Nét sau đuổi kịp nét trước: dấu tích trái lùi chớm ra ngoài khung lấy đà rồi lao tới húc vào đuôi dấu bên phải, hất nó bay vọt chéo lên khỏi khung còn mình dội lùi lại, dấu phải rơi xuống nhún một cái bên cạnh, cả hai về chỗ",
  ...xoNhau(960, {
    than: { tx: "150S -1.2, 180L -1.2, 292F 1.4, 350O 2, 560S -1, 800S 0" }, ngan: "150S 6, 185L 6, 300S -8, 380L -8, 580S 4, 800S 0", dai: "150S -8, 185L -8, 295S -13, 375L -13, 500S 1, 620S -2, 800S 0",
  }, { tx: "290L 0, 430S 3.7, 480L 3.7, 640F 0", ty: "290L 0, 430S -4, 480S -4.3, 640F .4, 710O .9, 860S 0" }, {
    mb: "290L 0, 400S -8, 490L -8, 660S 3, 850S 0", cb: "290L 0, 350S -8, 455S 8, 500L 8, 680S -8, 860S 0",
  }),
};
