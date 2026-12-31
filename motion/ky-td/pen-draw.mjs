import { spec } from "./_td.mjs";
import goc, { veTrung } from "../ky/pen-draw.mjs";
const DUR = 1040;
export default {
  y: "Bút đưa ngòi sang bên phải làm nửa dưới vòng trứng rút lên, lia một nhát rộng qua đáy sang trái vẽ khép vòng lại, rồi hất ngòi bay vọt ra khỏi miệng vòng, cắm về giữa làm cả vòng rung một nhịp",
  spec: spec(DUR, veTrung(DUR, { con: [14.8, 17], T: [190, 205, 540, 555, 860], giatVe: [2.5, -4.4], hat: true, root: { o: "12 12", r: "190S -7, 400G 0, 545G 9, 700G -2, 845G 0, 910O 3, 1010G 0", ty: "840L 0, 900O .9, 1000G 0" } }), { tron: true }),
  ve: goc.ve,
};
