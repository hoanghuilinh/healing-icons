import { spec } from "./_td.mjs";
import goc from "../ky/copies-3.mjs";
export default {
  y: "Đánh chiêng: tờ đặc vung ngửa ra ngoài góc trên rồi giáng chéo xuống, chữ L gần bật theo, chữ L xa văng hẳn ra ngoài góc và lắc rung như mặt chiêng, tiếng dội về hất tờ đặc ngửa ra lần nữa",
  spec: spec(1000, {
    truoc: { o: "8 8", tx: "150S -2, 300S 4.8, 400L 4.8, 590S -1.6, 770G .2, 900G 0", ty: "150S -2, 300S 4.8, 400L 4.8, 590S -1.6, 770G .2, 900G 0", r: "150S -14, 290S 0, 420L 0, 590S -8, 770G 1, 900G 0" },
    gan: { o: "12 12", tx: "176L 0, 320S 4.4, 385L 4.4, 570S -1.3, 740G .35, 870G 0", ty: "176L 0, 320S 4.4, 385L 4.4, 570S -1.3, 740G .35, 870G 0", r: "176L 0, 320S 0, 420S 4, 520S -4, 630S 2, 740G 0" },
    xa: { o: "16 16", tx: "196L 0, 335S 4.1, 400L 4.1, 590S -.6, 730G .5, 850G 0", ty: "196L 0, 335S 4.1, 400L 4.1, 590S -.6, 730G .5, 850G 0", r: "250L 0, 330S 7, 405S -6, 480S 6, 560S -6, 650S 3, 760G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
