import { spec } from "./_td.mjs";
import { mayGiay } from "../ky/paper-plane-2.mjs";
import { khep } from "../ky/paper-plane-4.mjs";
import goc, { MAY } from "../ky/paper-plane-3.mjs";
const DUR = 1060;
export default {
  y: "Máy bay giấy đứng trên hai góc cánh như bệ phóng: mũi lún sâu, hai chân doãi rộng, bật thẳng đứng rời hẳn mặt đất thon người lại như tên lửa, hết đà rơi xuống hai chân và nhún một nhịp",
  spec: spec(DUR, mayGiay(DUR, MAY,
    { o: "12 12", ty: "190S 4, 215L 4, 440O -5.3, 480L -5.3, 680F .4, 760O 2, 940G 0" },
    khep(DUR, { w: "190S 1.2, 215L 1.2, 400O .62, 480L .62, 680F .98, 760O 1.1, 940G 1", q: "190S -3.7, 215L -3.7, 400O .8, 480L .8, 680F 0, 760O -1.6, 940G 0", c: "190S -2.4, 215L -2.4, 400O -1, 480L -1, 680F 0, 760O -1, 940G 0" }),
  ), { tron: true }),
  ve: goc.ve,
};
