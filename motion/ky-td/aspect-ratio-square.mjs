import goc, { keoGoc } from "../ky/aspect-ratio-square.mjs";
// Bấm vào cùng lúc một cú sâu, rồi kéo ra từng góc: góc trên trước, góc dưới sau, chờ nhau ở ngoài rồi cùng về.
export default {
  y: "Hai góc ngắm cùng bấm chụm vào làm khung vuông thu nhỏ, rồi góc trên lôi khung phình về một phía, góc dưới lôi nốt phía kia thành ô vuông quá khổ, khựng một nhịp và bật về",
  spec: keoGoc(1020, {
    p: "190S 1.8, 240L 1.8, 430S -3.3, 660L -3.3, 870S .35, 995G 0", q: "190S 1.8, 400L 1.8, 600S -3.3, 660L -3.3, 870S .35, 995G 0",
    a: "175S 1.05, 233L 1.05, 423S -3.8, 645L -3.8, 870S .4, 995G 0", b: "175S 1.05, 393L 1.05, 593S -3.8, 645L -3.8, 870S .4, 995G 0",
  }),
  ve: goc.ve,
};
