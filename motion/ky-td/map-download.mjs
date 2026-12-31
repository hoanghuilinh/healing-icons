import { spec } from "./_td.mjs";
import goc from "../ky/map-download.mjs";
import { giay } from "../ky/map-check.mjs";
const DUR = 980, T = 410;
export default {
  y: "Mũi tên co mình nhấc cao tới nóc bản đồ rồi rơi thẳng xuống xuyên qua đáy khung, cả tờ giấy bị kéo tụt sâu theo, góc phải sụp nặng nhất rồi nảy vọt về",
  spec: spec(DUR, {
    ...giay(DUR, { cham: T, sup: 1.8, keo: [0, 3.2], tre: 18, cho: 2, phai: 15.7387, day: 10.5359, rut: { phai: `230O 5.6, 280L 5.6, ${T}F 0, ${T + 90}L 0, ${T + 190}O .9, ${T + 360}G 0` }, nhip: [[125, "O", 1], [330, "G", -0.2], [490, "G", 0]] }),
    ten: { o: "17.6667 24", tx: `230O -1.4, 280L -1.4, ${T}F 0`, ty: `230O -6.6, 280G -6.6, ${T}F .8, ${T + 90}O 3.4, ${T + 300}G -.2, 860G 0`, sy: `210O .84, 280G .88, ${T - 10}F 1.14, ${T + 90}O .82, ${T + 290}G 1.04, 860G 1`, sx: `210O 1, ${T - 10}F .95, ${T + 90}O 1.08, ${T + 290}G 1` },
  }, { tron: true }),
  ve: goc.ve,
};
