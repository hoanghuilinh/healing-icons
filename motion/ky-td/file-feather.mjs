import { spec } from "./_td.mjs";
import { longViet, veLong } from "../ky/file-feather.mjs";
import { gap } from "../ky/file.mjs";
// Nét viết dài và cong hơn bản trong khung nên vẽ lại với đường mực riêng.
const DUR = 1060, L = longViet(DUR, { x: 9.2, rong: 9.6, cao: 1.4, song: 1, goc: [0, 0], T0: 230, T1: 630, dau: [[130, "O", -2, -3, 0]], dat: "G", thu: [640, 725], ve: [[715, "G", 5.2, 0, 0], [920, "S", -0.3, 0.1, 0], [1030, "G", 0, 0, 0]] }, {
  nang: -0.2, k: "230L 0, 360S -11, 540S 9, 700S -3, 840S 0", r: "130O 14, 230L 14, 430S 8, 620S -20, 740O -14, 920S 3, 1030G 0",
  than: { o: "20.3333 8.3333", r: "150L 0, 345S 10.5, 420S 10.5, 635S -4, 700S -4, 880G 1.4, 1000G 0" },
});
export default {
  y: "Lông vũ bay bổng lên lượn sang trái rồi sà xuống viết một nét cong thật dài kéo ra tận ngoài mép, thân lông uốn theo tay, tờ giấy treo ở mép trên bị đẩy chân văng sang trái rồi xoay hẳn theo tay về bên phải, lông lượn về thì giấy đu lại",
  spec: spec(DUR, { ...L.bp, ...gap(DUR, "230L 1, 400O .55, 560S 1.12, 720G .6, 890G 1.08, 1010G 1") }, { tron: true }),
  ve: veLong(L.muc),
};
