import { spec } from "./_td.mjs";
import { vietNet } from "../ky/pin-pen.mjs";
import { butTru, veBut } from "../ky/database-pen.mjs";
const DUR = 1000, B = vietNet({ x: 12.4, rong: 8.3, cao: 1.2, song: 1.5, goc: [6, 34], T0: 190, T1: 590, dau: [[125, "O", 0.6, -3.4, 12]], dat: "G", thu: [605, 690], ve: [[690, "L", 7.4, -3, -28], [860, "S", -0.3, 0.1, 3], [970, "G", 0, 0, 0]] });
export default {
  y: "Bút nhấc bổng lên rồi hạ xuống viết một nét lượn thật dài dưới chân trụ kéo ra ngoài, trụ được ghi cao dần từng nấc: nhịp viết đầu đẩy vành giữa vọt lên, nhịp sau đẩy mặt đĩa vọt lên tiếp, bút lượn về thì cả trụ sập khít xuống",
  // Nét viết dài hơn bản trong khung nên vẽ lại với đường mực riêng.
  spec: spec(DUR, butTru(DUR, B, {
    dia: "195L 0, 265O 1.2, 385S -1.7, 450S -.6, 575S -4.4, 625L -4.4, 790F 1.3, 900G 0", giua: "195L 0, 265O .9, 385S -2.6, 450S -1.8, 575S -3, 625L -3, 790F .5, 900G 0", day: "195L 0, 265O .8, 385S -.4, 450S .7, 575S 0",
  }), { tron: true }),
  ve: veBut(B),
};
