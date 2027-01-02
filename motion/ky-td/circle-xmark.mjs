import { spec } from "./_td.mjs";
import goc from "../ky/circle-xmark.mjs";
// Nhát một chém xuống như bản trong khung, nhát hai đổi thành hất ngược từ dưới lên (d âm: nét thu về đầu dưới phải).
export default {
  y: "Nét chéo đầu rút lên rồi chém xuống, nện cả vòng văng chéo ra ngoài góc dưới trái, nét kia thu về dưới rồi hất ngược lên, tung vòng vọt qua nóc khung, vòng rơi về giữa",
  spec: spec(1040, {
    vong: { o: "12 12", tx: "150S .8, 225F .2, 355O -3.3, 472S -2.9, 650O -1.6, 830S .2, 980S 0", ty: "150S -.8, 225F -.2, 355O 3.5, 472S 2.8, 650O -3.9, 830S .5, 980S 0", r: "150S 3, 225F 1, 355O -14, 472S -9, 650O 10, 830S -2, 980S 0" },
    mot: { o: "12 12", up: "vong", d: "140S .2, 235F 0", tx: "140S .45, 235F -.8, 420S 0", ty: "140S -.45, 235F .8, 420S 0" },
    hai: { o: "12 12", up: "vong", d: "300L 0, 390S -.23, 475F 0", tx: "300L 0, 390S .45, 475F -1.0, 680S 0", ty: "300L 0, 390S .45, 475F -1.0, 680S 0" },
  }, { tron: true }),
  ve: goc.ve,
};
