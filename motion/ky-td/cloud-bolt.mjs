import { spec } from "./_td.mjs";
import goc from "../ky/cloud-bolt.mjs";
const DUR = 1040;
export default {
  y: "Mây hớp tia sét lên rồi phóng chéo nó ra ngoài góc dưới trái, sức giật hất mây văng ngửa lên góc trên phải, rồi cả hai hút nhau về",
  spec: spec(DUR, {
    // Tia sét ngả theo đúng hướng bay.
    set: { o: "11.3333 17.3333", ty: "150S -1.5, 172L -1.5, 345F 4.3, 420O 5.2, 750S -.4, 960S 0", tx: "150S .8, 172L .8, 345F -3.4, 420O -4.1, 750S .2, 960S 0", r: "150S -3, 172L -3, 345F 20, 420O 21, 750S -2, 960S 0" },
    may: { o: "12 11", tx: "310L 0, 500O 3.9, 570S 3.8, 830S -.3, 1000S 0", ty: "310L 0, 500O -4.3, 570S -4.2, 830S .3, 1000S 0", r: "310L 0, 500O 9, 570S 8.5, 830S -1.5, 1000S 0", s: "150S .95, 172L .95, 330S 1.02, 560S 1" },
    go: { o: "12 11", up: "may", d: "150S -.4, 200L -.4, 345S 0" },
  }, { tron: true }),
  ve: goc.ve,
};
