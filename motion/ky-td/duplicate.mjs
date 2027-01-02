import { xien, veXien } from "../ky/duplicate.mjs";
export default {
  y: "Đổi dáng kiểu soi gương: hai tờ chụm sát rồi bật ra hai góc như lùi lại ngắm nhau, tờ trước ngả xiên bắt chước tờ sau, tờ sau đứng thẳng bắt chước tờ trước, lúc lắc nhìn nhau rồi cùng lao vào cụng một cái và trả dáng",
  spec: xien(1000, false, [3, 9, 36, 48], {
    truoc: { tx: "6S -.1, 7L -.1, 16O 4, 28L 4, 38F 0, 43O .9, 52S 0", ty: "6S -.3, 7L -.3, 16O 3.3, 28L 3.3, 38F -.3, 43O .7, 52S 0", r: "6S 2, 7L 2, 17S -23, 24S -8, 30S -16, 39S 3, 50S 0" },
    sau: { tx: "6S .1, 7L .1, 16O -3.9, 28L -3.9, 38F 0, 43O -.7, 52S 0", ty: "6S .4, 7L .4, 16O -3.3, 28L -3.3, 38F .2, 43O -.6, 52S 0", r: "6S -4, 7L -4, 17S 21, 24S 5, 30S 13, 39S -3, 50S 0" },
  }),
  ve: veXien(),
};
