import { spec } from "./_td.mjs";
import { uonTre } from "../ky/circle-compose-3.mjs";
import goc, { nhung } from "../ky/compose-3.mjs";
const DUR = 1020;
export default {
  y: "Lông vũ nhấc hẳn ngòi lên khỏi ô, dựng gần thẳng đứng rồi cắm xuống đáy ô hai cái như chấm mực, ô lún sâu theo từng cái chấm, rồi lông hất vút ngòi lên ngả rạp ra ngoài miệng ô, ngọn lông vẫy trễ qua lại rồi yên",
  spec: spec(DUR, nhung(DUR, {
    long: {
      tx: "125S -.6, 285G .8, 540L .8, 680O -1.2, 760S -1, 940G 0",
      ty: "125S -2.6, 260G 1.9, 295L 1.9, 380S -1.8, 470F 1.9, 520L 1.9, 675O -3.6, 750S -3.3, 910G .4, 990G 0",
      r: "125S 7, 285G -19, 380S -13, 470F -21, 520L -21, 685O 15, 760S 15, 920G -2, 1000G 0",
    },
    khop: uonTre([[135, "S", 1], [270, "F", -3], [375, "S", 2.6], [475, "F", -2.2], [610, "O", -3.9], [735, "S", 4.2], [865, "S", -2.2], [955, "S", 0]], 13, [0, 1.4, 1.75, 2]),
    o: { o: "12 21.3333", ty: "250L 0, 310O 1.8, 385S -.4, 465L 0, 530O 2.4, 675G -1, 850G 0", sy: "250L 1, 310O .94, 385S 1, 465L 1, 530O .92, 675G 1.04, 850G 1" },
  }), { tron: true }),
  ve: goc.ve,
};
