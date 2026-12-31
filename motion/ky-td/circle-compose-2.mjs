import { spec } from "./_td.mjs";
import goc, { vongNe, xoayBut } from "../ky/circle-compose-2.mjs";
const DUR = 1000, but = (o, d) => ({ o, tx: `130S -.8, 330O ${2.2 + d}, 440L ${2.2 + d}, 625F -.5, 690O -1.3, 830G .25, 960G 0`, ty: `130S .8, 330O ${-2.2 - d}, 440L ${-2.2 - d}, 625F .5, 690O 1.3, 830G -.25, 960G 0`, r: `${xoayBut({ T0: 130, T1: 640, lui: 10, qua: 6 })}, 830G 358.5, 960G 360`, s: "140G 1, 270S .92, 480L .92, 625S 1" });
export default {
  y: "Bút nhún xuống rồi được tung lên khỏi miệng vòng, xoay trọn một vòng trên không, hai đầu nét vòng dạt ra nhường chỗ rồi khép theo, bút rơi về chấm ngòi xuống đúng chỗ cũ làm cả vòng lún sâu một nhịp",
  spec: spec(DUR, {
    ...vongNe(DUR, { o: "12 12", tx: "615L 0, 690O -1.6, 830G .4, 960G 0", ty: "615L 0, 690O 1.6, 830G -.4, 960G 0" }, but("15.7 8.3", 0), { khe: 0.95, hep: 4 }),
    butd: but("15.3333 8.6667", 0.3),
  }, { tron: true }),
  ve: goc.ve,
};
