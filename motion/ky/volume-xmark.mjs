import { spec, net } from "./_dung.mjs";
import { loa, mieng } from "./volume-plus.mjs";
// Nét một chém từ trên phải xuống, nét hai chém từ trên trái xuống.
const MOT = "M21.6667 9.6667L17 14.3333", HAI = "M17 9.6667L21.6667 14.3333";
// Khuyết đứng yên theo chữ X lúc nghỉ, nên loa sụp vào tới đâu cũng chừa khe cho dấu.
const KHUYET = `<path fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" d="${MOT}${HAI}"/>`;
export default {
  y: "Loa đang căng miệng thì hai nhát chém lần lượt giáng xuống, nhát đầu làm nửa miệng dưới sụp vào, nhát sau sập nốt nửa trên, loa rụt lùi theo từng nhát rồi mở lại",
  spec: spec(900, {
    mot: { o: "19.3333 12", d: "130O .24, 155L .24, 240F 0", tx: "130O .3333, 155L .3333, 240F -.5333, 420G 0", ty: "130O -.3333, 155L -.3333, 240F .5333, 420G 0" },
    hai: { o: "19.3333 12", d: "270L 0, 390G .24, 410L .24, 495F 0", tx: "270L 0, 390G -.3333, 410L -.3333, 495F .5333, 670G 0", ty: "270L 0, 390G -.3333, 410L -.3333, 495F .5333, 670G 0" },
    ...mieng({
      dx: 1.3333,
      hop: { tx: "225L 0, 315O -.6, 420G -.4, 482L -.4, 570O -1.1333, 605G -1.1333, 770G .1067, 860G 0" },
      tren: "140O 4, 225G 4, 320O 1, 482L 1, 570O -10, 605G -10, 770G 1.5, 870G 0",
      duoi: "140O 4, 225G 4, 315O -8, 430G -5, 482L -5, 570O -10, 605G -10, 770G 1.5, 870G 0",
      // Đầu nét miệng rút lại một chút khi sụp vào, chừa khe cho dấu. Lúc nghỉ dài thừa một sợi tóc để đầu tròn không bị hụt.
      netTren: { d: "0L -.008, 482L -.008, 570O .07, 605G .07, 770G -.008, 900L -.008" },
      netDuoi: { d: "0L -.008, 210L -.008, 285O .1, 430L .09, 570O .07, 605G .07, 770G -.008, 900L -.008" },
    }),
  }, { tron: true }),
  ve: loa({ dx: 1.3333, dau: 5.7419, khuyet: [KHUYET, KHUYET], phu: (c) => net("mot", MOT, c) + net("hai", HAI, c) }),
};
