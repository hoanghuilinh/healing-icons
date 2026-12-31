import { spec } from "./_td.mjs";
import goc, { keoCo } from "../ky/message-flag.mjs";
const DUR = 1000;
export default {
  y: "Vải tuột xuống chân cán, rồi được kéo vụt lên đỉnh nhấc bổng cả cán khỏi chỗ, lá cờ phất tung lên rồi vẫy nhỏ dần trong lúc cán cắm xuống, bong bóng bị giật ngả hẳn ra sau rồi lắc về",
  spec: spec(DUR, keoCo(DUR, {
    co: { tx: "300L 0, 440O .9, 500L .9, 650G 0", ty: "300L 0, 440O -3.6, 500L -3.6, 625F .5, 760G 0", r: "300L 0, 440O 7, 500L 7, 650G -2, 800G 0" },
    keo: "185S 3.8, 230L 3.8, 400S 0",
    a: "185S 6, 230L 6, 345G 15, 475G -18, 640G 12, 790G -5, 930G 0",
    b: "185S 11, 230L 11, 375G 27, 520G -31, 685G 20, 830G -8, 960G 0",
    than: { r: "250L 0, 440O -8.5, 500L -8.5, 680G 3.5, 860G 0" }, hep: [2, 9],
  }), { tron: true }),
  ve: goc.ve,
};
