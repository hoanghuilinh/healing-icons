import { spec } from "./_td.mjs";
import goc from "../ky/envelope-open.mjs";
import { roi } from "./_vien.mjs";
// Tờ thư khép kín bốn cạnh vì nó bay hẳn ra ngoài.
const CU = "M4.6667 36V16.8667a1.6667 1.6667 0 0 1 1.6667-1.6667h11.3333a1.6667 1.6667 0 0 1 1.6667 1.6667V36", THU = "M6 15.2H18A1.3333 1.3333 0 0 1 19.3333 16.5333V22.6667A1.3333 1.3333 0 0 1 18 24H6A1.3333 1.3333 0 0 1 4.6667 22.6667V16.5333A1.3333 1.3333 0 0 1 6 15.2Z";
export default {
  y: "Phong bì thụp xuống lấy đà rồi phóng lá thư bay hẳn khỏi miệng, vọt qua nóc khung, lá thư ngả nghiêng chao trên cao, rồi rơi tọt thẳng vào làm phong bì bẹp dí, nhún nhẹ và yên",
  spec: spec(960, {
    than: { o: "12 21.3333", ty: "140S .6, 270O 3.2, 420S 2.6, 628S 2.4, 690O 2.9, 810S -.4, 910S 0", sy: "140S .86, 250O 1.04, 360S 1, 625L 1, 690O .8, 800S 1.05, 900S 1", sx: "140S 1.05, 250O .98, 360S 1, 625L 1, 690O 1.07, 800S .985, 900S 1" },
    nap: { o: "12 9", up: "than", ty: "70S .6, 790L .6, 900S 0" },
    thu: { o: "12 19.6", ty: `130L 0, 345S -16, 420S -16.7, ${roi(420, 632, -16.7, 0)}, 668L 5`, r: "170L 0, 345S 13, 440S -7, 560S 0", op: "0L 0, 129L 0, 130L 1, 668L 1, 669L 0" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(goc.ve).map(([k, v]) => [k, v.replaceAll(CU + "z", THU).replaceAll(CU, THU)])),
};
