import { spec, net, mo } from "./_dung.mjs";
// Lúc giơ lên hai nét vẫn bắt chéo nên luôn là dấu x. Nét một chém từ trên phải xuống, nét hai chém từ trên trái xuống và đập vào nét một.
const MOT = "M14 4L4 14", HAI = "M4 4L14 14";
export default {
  y: "Hai nét rút lên như hai lưỡi dao giơ cao, nét một chém xuống, nét hai chém theo đập vào làm nét một bật nghiêng rung lại",
  spec: spec(800, {
    mot: { o: "9 9", d: "130O .17, 160L .17, 265F 0", tx: "130O 1.5, 160L 1.5, 265F -1.4, 352L -1.2, 430O 1.6, 560G -.3, 710G 0", ty: "130O -1.5, 160L -1.5, 265F 1.4, 352L 1.2, 430O 1.6, 560G -.3, 710G 0", r: "352L 0, 430O 14, 560G -5, 710G 0" },
    hai: { o: "9 9", d: "150O .25, 260L .27, 370F 0", tx: "150O -1.5, 260L -1.7, 370F 1.7, 540G -.2, 690G 0", ty: "150O -1.5, 260L -1.7, 370F 1.7, 540G -.2, 690G 0" },
  }),
  ve: {
    outline: net("mot", MOT, 2) + net("hai", HAI),
    "outline-duo": net("mot", MOT) + net("hai", HAI),
    fill: net("mot", MOT, 2) + net("hai", HAI),
    "fill-duo": mo(0.4, net("hai", HAI, 2)) + net("mot", MOT),
  },
};
