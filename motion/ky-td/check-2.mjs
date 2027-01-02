import { H, mocTich } from "../ky/check-2.mjs";
export default {
  y: "Ký nhanh một nét: ngòi bút nhún xuống ở nét ngắn, nét dài rạp cong xuống, rồi cổ tay quất vọt ra hẳn ngoài giấy, ngọn nét đá cong thành đuôi chữ ký dài, cả dấu bị lôi bay lên khỏi mặt giấy, rồi rơi xuống nhún một cái về chỗ",
  ...mocTich(900, H, {
    ty: "150S 1.9, 185L 1.9, 380S -4, 440S -4.3, 620F .5, 690O .9, 850S 0", tx: "150S -.8, 185L -.8, 380S 0, 460L 0, 665S .1, 820G 0",
  }, {
    ma: "150S 8, 185L 8, 370S -14, 460L -14, 665S 2, 820G 0", mb: "150S 3, 190L 3, 380S -25, 460L -25, 675S 3, 840G 0",
    cb: "150S -10, 220L -10, 415S 38, 465L 38, 685S -6, 840G 0", l: "150S -.08, 180L -.08, 380S .27, 460L .27, 665S -.03, 820G 0",
  }),
};
