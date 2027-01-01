import { spec } from "./_td.mjs";
import goc, { HINH, tenVaoGoc } from "../ky/arrow-to-corner-bottom-left.mjs";
const DUR = 1250;
export default {
  y: "Mũi tên lùi hẳn ra ngoài khung rồi lao vào góc gõ keng, bị dội văng ngược, hai cạnh góc rung bần bật như âm thoa ngân dài, mũi tên khẽ quay lại chạm nhẹ vào góc cho tiếng ngân tắt ngay, rồi lui về chỗ",
  spec: spec(DUR, tenVaoGoc(DUR, HINH, {
    tam: 7,
    ten: { mui: "190S -3, 220L -3, 335F 5.3, 350L 5.3, 500O -2.4, 590L -2.4, 780S 5.1, 880L 5.1, 1060S -.5, 1190S 0", duoi: "190S -1.6, 225L -1.6, 355F 6.3, 365L 6.3, 530O -3.4, 600L -3.4, 800S 5.5, 880L 5.5, 1080S -.5, 1200S 0", cup: "220L 0, 320F 9, 390O -9, 560S 0", nghieng: "350L 0, 440O -7, 560S 5, 680S 0" },
    goc: { khep: "335L 0, 385O -15, 455S 15, 525S -13, 595S 11, 665S -9, 735S 4, 785S -1, 830S 0", di: "335L 0, 385O 1.4, 480S -.8, 590S 0, 780L 0, 830O .5, 960S 0" },
  }), { tron: true }),
  ve: goc.ve,
};
