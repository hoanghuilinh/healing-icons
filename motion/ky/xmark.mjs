import { spec, net, mo } from "./_dung.mjs";
// Lúc giơ lên hai nét vẫn bắt chéo nên luôn là dấu x. Nét một chém từ trên phải xuống, nét hai chém từ trên trái xuống và đập vào nét một.
const MOT = "M18.6667 5.3333L5.3333 18.6667", HAI = "M5.3333 5.3333L18.6667 18.6667";
export default {
  y: "Hai nét rút lên như hai lưỡi dao giơ cao, nét một chém xuống, nét hai chém theo đập vào làm nét một bật nghiêng rung lại",
  spec: spec(800, {
    mot: { o: "12 12", d: "130O .06, 160L .06, 265F 0", tx: "130O 1.9, 160L 1.9, 265F -1.8667, 352L -1.6, 430O 2.1333, 560G -.4, 710G 0", ty: "130O -1.9, 160L -1.9, 265F 1.8667, 352L 1.6, 430O 2.1333, 560G -.4, 710G 0", r: "352L 0, 430O 14, 560G -5, 710G 0" },
    hai: { o: "12 12", d: "150O .06, 260L .08, 370F 0", tx: "150O -2, 260L -2.2667, 370F 2.2667, 540G -.2667, 690G 0", ty: "150O -2, 260L -2.2667, 370F 2.2667, 540G -.2667, 690G 0" },
  }),
  ve: {
    outline: net("mot", MOT, 2) + net("hai", HAI),
    "outline-duo": net("mot", MOT) + net("hai", HAI),
    fill: net("mot", MOT, 2) + net("hai", HAI),
    "fill-duo": mo(0.4, net("hai", HAI, 2)) + net("mot", MOT),
  },
};
