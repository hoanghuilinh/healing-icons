import { spec } from "./_td.mjs";
import goc, { HINH, duongCua } from "../ky/arrow-turn-down.mjs";
const DUR = 1200;
// Đuôi dừng ngay trước khúc cua: luôn còn nguyên khúc cong để hình không thành mũi tên xuống.
export default {
  y: "Mũi tên rồ ga giật lùi một cái ngắn rồi lao thẳng xuống dưới khung, cánh khép nhọn, đuôi bị kéo theo ngắn lại thành cái móc, tới đáy xoè cánh phanh, rồi mũi bật ngược lên đẩy đuôi trườn qua khúc cua văng dài ra bên trái, xong trượt tới về chỗ",
  spec: spec(DUR, duongCua(DUR, HINH, {
    mui: "150S -4, 170L -4, 300F 4.4, 350O 6.2, 440L 6.2, 640S -7.2, 680S -7.2, 890S .9, 1080S 0", duoi: "150S -1.6, 195L -1.6, 355F 2.8, 410O 3.3, 455L 3.3, 620F -4.6, 690O -6.6, 900S .6, 1090S 0",
    cup: "150S 0, 290F 15, 350O -7, 480S 0, 600S 7, 720S 0",
  }), { tron: true }),
  ve: goc.ve,
};
