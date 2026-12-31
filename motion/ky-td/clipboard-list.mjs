import { spec } from "./_td.mjs";
import goc, { hangTich, kepLac } from "../ky/clipboard-list.mjs";
export default {
  y: "Bảng ngả lấy đà, hai hàng thụt vào, rồi từng hàng được tích: gạch vụt ra hất chấm nẩy cao, hàng trên xô bảng ngả hẳn sang phải nhổm một góc chân, hàng dưới đá chân bảng văng ngược lại, kẹp lắc trễ theo, bảng chao về đứng yên",
  spec: spec(1060, {
    bang: { o: "12 12.6667", r: "160O -7, 230L -7, 385O 14, 530S -2, 575L -2, 700O -13, 870G 3, 980G 0", tx: "160O -.8, 230L -.8, 385O 2.2, 530S -.2, 575L -.2, 700O 2, 870G -.4, 980G 0", ty: "160O .5, 230L .5, 385O -2.8, 530F .2, 575L .2, 700O -2.4, 870G .3, 980G 0" },
    ...hangTich(1, 11.6667, 155, 190, 0.9, 1.5), ...hangTich(2, 15.6667, 190, 500, 0.9, 0.75),
    ...kepLac("245L 0, 410O -13, 560S 5, 595L 5, 730O 13, 880G -4, 980G 0", [240, 310, 860, 970], "245L 0, 390O -.9, 530F 0, 595L 0, 715O -.9, 860F 0"),
  }, { tron: true }),
  ve: goc.ve,
};
