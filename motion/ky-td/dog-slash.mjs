import { spec } from "./_td.mjs";
import goc from "../ky/dog-slash.mjs";
import { doc } from "../ky/bug-slash.mjs";
// Nhún nhảy mừng trước khi bị chém: cả con và dây dắt cùng nhấc.
const nhay = (a, b) => `30L 0, 125O ${a}, 215F 0, 310O ${b}, 400F 0`;
export default {
  y: "Con chó nhảy cẫng lên vẫy đuôi tít thì vạch lao xuống chém phập, dây dắt quật ngược lên, nó giật lùi hẳn về phía sau, thân ngả rạp trên hai chân sau, đuôi cụp sát mông, rồi mới rón rén bước về chỗ",
  spec: spec(1120, {
    vach: { o: "12 12", ...doc("140L 0, 320G 1.2, 395L 1.2, 485F -1, 535O -1.8, 790G .25, 940G 0") },
    sau: { o: "3 21.3333", ty2: nhay(-1.5, -1.2), tx: "474L 0, 605O -2.6, 665L -2.6, 870G .3, 1030G 0", ty: "474L 0, 605O .8, 665L .8, 870G -.1, 1030G 0", r: "474L 0, 605O -5, 665L -5, 870G 1, 1030G 0", sy: "474L 1, 605O .9, 665L .9, 870G 1.02, 1030G 1" },
    truoc: { o: "15.6667 21.3333", ty2: nhay(-1.5, -1.2), tx: "478L 0, 610O -1.6, 670L -1.6, 875G .2, 1035G 0", ty: "478L 0, 610O .8, 670L .8, 875G -.1, 1035G 0", r: "478L 0, 610O -3, 670L -3, 875G .7, 1035G 0", sy: "478L 1, 610O .95, 670L .95, 875G 1.01, 1035G 1" },
    duoi: { o: "5.3333 9", up: "sau", r: "85O 30, 180S -14, 275S 30, 370S -14, 472S 14, 660S -42, 715L -42, 910G 12, 1060G 0" },
    gai: { o: "3 21.3333", up: "sau", ty: "480L 0, 496L 5, 960L 5, 1000L 0" },
    day: { o: "7.6667 1.6667", ty2: nhay(-1.8, -1.5), r: "90O 6, 200S -8, 310S 6, 474S 0, 600O 42, 665L 42, 880G -12, 1050G 0", tx: "474L 0, 600O -2, 665L -2, 880G 0", ty: "474L 0, 600O -1.2, 665L -1.2, 880G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
