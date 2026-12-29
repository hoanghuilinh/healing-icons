import { spec, net } from "./_dung.mjs";
import { CUNG, DAU, TO, quayVong, veVong } from "./arrow-rotate-anticlockwise-check.mjs";
// Nét một chém từ trên phải xuống, nét hai chém từ trên trái xuống.
const MOT = "M11 7L7 11", HAI = "M7 7L11 11";
export default {
  y: "Mũi tên vòng lùi lại rút đuôi lấy đà rồi quay trọn một vòng, vừa về đích thì hai nét chéo chém xuống lần lượt, vòng giật nhẹ theo từng nhát",
  spec: spec(960, {
    ...quayVong(-1, 626, { tx: "590L 0, 640O -.35, 705G 0, 765O .5, 920G 0", ty: "590L 0, 640O .35, 705G 0, 765O .5, 920G 0" }),
    mot: { o: "9 9", s: "130O .87, 510L .87, 590F 1.06, 705L 1.06, 860G 1", d: "130O .13, 440L .13, 510O .2, 590F 0", tx: "440L 0, 510O .3, 590F -.75, 750G 0", ty: "440L 0, 510O -.3, 590F .75, 750G 0" },
    hai: { o: "9 9", s: "130O .87, 625L .87, 705F 1.06, 765L 1.06, 900G 1", d: "130O .13, 560L .13, 625O .22, 705F 0", tx: "625L 0, 705F .75, 765L .75, 920G 0", ty: "625L 0, 705F .75, 765L .75, 920G 0" },
  }, { tron: true }),
  ve: veVong(CUNG, DAU, TO, (c) => net("mot", MOT, c) + net("hai", HAI, c)),
};
