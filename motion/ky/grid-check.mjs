import { spec, net } from "./_dung.mjs";
import { veBaO, datO } from "./grid-plus.mjs";
// Tách ở khuỷu như check.mjs: nét ngắn đi theo cả dấu, nét dài là đuôi vung.
const NGAN = "M14.3333 7.0773L16.4787 9.2227", DAI = "M16.4787 9.2227L21.008 3.3333";
export default {
  y: "Dấu tích nhấc lên rút đuôi, ấn khuỷu xuống rồi quất đuôi vọt lên, hích ba ô dạt ra ba phía, hai ô kề dồn về trước, ô chéo về sau",
  spec: spec(860, {
    dau: { o: "16.4787 9.2227", tx: "140O .2667, 225F -.2667, 390O -.4667, 440L -.4667, 600G 0", ty: "140O -1.3333, 225F 1.1333, 390O .4, 440L .4, 600G -.1067, 740G 0", r: "140O -8, 225F 3, 390O 7, 440L 7, 600G -1.5, 740G 0", s: "140O .94, 225L .97, 390O 1.15, 440L 1.15, 600G .98, 740G 1" },
    dai: { o: "16.4787 9.2227", up: "dau", d: "140O .24, 215L .24, 370O 0", r: "140O 6, 215L 8, 380O -7, 580G 1.5, 720G 0" },
    ...datO(270, true),
  }, { tron: true }),
  ve: veBaO((c) => net("dau", NGAN, c) + net("dai", DAI, c), { tren: true }),
};
